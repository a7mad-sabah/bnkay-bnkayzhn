<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
include __DIR__ . "/db.php";

$conn->set_charset("utf8mb4");

function buildProxyBaseUrl(): string {
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $hostHeader = $_SERVER['HTTP_HOST'] ?? 'localhost';
    $scriptDir = rtrim(str_replace("\\", "/", dirname($_SERVER['SCRIPT_NAME'] ?? '')), '/');
    return $scheme . "://" . $hostHeader . $scriptDir . "/get_file.php?file=";
}

function resolveTableFolder(string $table, string $column = ""): string {
    $t = strtolower(trim($table));
    $c = strtolower(trim($column));

    if ($c === "balganama" || $t === "file" || $t === "files" || $c === "file_path") {
        return "file";
    }
    if ($t === "videos") return "video";
    if ($t === "paragraphs") return "paragraph";
    if ($t === "manuscripts") return "dastnows";
    if ($t === "audios") return "deng";
    if ($t === "books") return "keteb";

    return $t !== "" ? $t : "file";
}

function normalizeMediaItems($rawValue): array {
    if (empty($rawValue)) {
        return [];
    }

    if (is_array($rawValue)) {
        $items = $rawValue;
    } else {
        $trimmed = trim((string)$rawValue);
        if ($trimmed === "" || $trimmed === "[]" || strtolower($trimmed) === "null") {
            return [];
        }
        $decoded = json_decode($trimmed, true);
        if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
            $items = $decoded;
        } else {
            $items = preg_split('/[،,]+/u', $trimmed);
        }
    }

    $cleanItems = [];
    foreach ($items as $item) {
        if (is_array($item)) {
            $val = trim((string)($item['url'] ?? $item['path'] ?? $item['name'] ?? ''));
        } else {
            $val = trim((string)$item);
        }
        if ($val !== "" && strtolower($val) !== "null") {
            $cleanItems[] = $val;
        }
    }
    return $cleanItems;
}

function buildMediaUrl(string $rawItem, string $defaultFolder, string $proxyBase): string {
    $str = trim($rawItem);
    if ($str === "") {
        return "";
    }

    if (preg_match('/^https?:\/\//i', $str)) {
        $parts = preg_split('#/uploads/#i', $str, 2);
        if (isset($parts[1]) && $parts[1] !== '') {
            $pathOnly = parse_url($parts[1], PHP_URL_PATH) ?: $parts[1];
            $rel = ltrim(rawurldecode(str_replace("\\", "/", $pathOnly)), "/");
            return $proxyBase . rawurlencode($rel);
        }
        return $str;
    }

    $cleanRel = str_replace("\\", "/", $str);
    $cleanRel = preg_replace('#^[a-zA-Z]:/+#', '', $cleanRel);
    $cleanRel = preg_replace('#^(\.\./)+|^(api/)?uploads/#i', '', ltrim($cleanRel, "/"));
    $cleanRel = preg_replace('#^(files|balganama)/#i', 'file/', $cleanRel);

    $prefix = $defaultFolder . "/";
    if (stripos($cleanRel, $prefix) !== 0) {
        $cleanRel = $prefix . ltrim($cleanRel, "/");
    }

    return $proxyBase . rawurlencode($cleanRel);
}

function attachRowMediaUrls(array $row, string $table, string $proxyBase): array {
    $mediaColumns = ["balganama", "files", "file_path"];
    $mediaUrls = [];
    $allUrls = [];

    foreach ($mediaColumns as $col) {
        if (!array_key_exists($col, $row)) {
            continue;
        }
        $items = normalizeMediaItems($row[$col]);
        $folder = resolveTableFolder($table, $col);
        $colUrls = [];

        foreach ($items as $item) {
            $url = buildMediaUrl($item, $folder, $proxyBase);
            if ($url !== "") {
                $colUrls[] = $url;
                $allUrls[] = $url;
            }
        }

        $mediaUrls[$col] = array_values(array_unique($colUrls));
    }

    $row["media_urls"] = $mediaUrls;
    $row["files_urls"] = array_values(array_unique($allUrls));

    return $row;
}

function tableHasColumn(mysqli $conn, string $table, string $column): bool {
    $res = $conn->query("SHOW COLUMNS FROM `$table`");
    if (!$res) {
        return false;
    }
    while ($col = $res->fetch_assoc()) {
        if (isset($col['Field']) && $col['Field'] === $column) {
            $res->free();
            return true;
        }
    }
    $res->free();
    return false;
}

$field = trim($_GET['field'] ?? '');
$value = trim($_GET['value'] ?? '');

if ($field === '' || $value === '') {
    echo json_encode([], JSON_UNESCAPED_UNICODE);
    exit;
}

// 🔐 فیلدە ڕێگەپێدراوەکان (بەڵگەنامە و بەشەکانی تر)
$allowedFields = [
    'naw', 'jori_balga', 'sal', 'sarnuser', 'xawen_imtiyaz',
    'ziman', 'bash', 'nuseran', 'tagekan', 'tags',
    'photo_type', 'photographer', 'capture_location',
    'nusari_nama', 'jori_nama',
    'farmanga', 'zhmaray_farmanga', 'zhmaray_polenkrdn',
    'shwen', 'klili_shwen', 'znciray_gshti',
    'nawnishani_balganama', 'babatakan', 'rekxar'
];

if (!in_array($field, $allowedFields, true)) {
    echo json_encode([], JSON_UNESCAPED_UNICODE);
    exit;
}

$tables = ['govar', 'rojname', 'nama', 'photos', 'file'];
$likeFields = ['nuseran', 'tagekan', 'tags', 'bash', 'babatakan'];
$proxyBase = buildProxyBaseUrl();
$results = [];

foreach ($tables as $table) {
    if (!tableHasColumn($conn, $table, $field)) {
        continue;
    }

    if (in_array($field, $likeFields, true)) {
        $cleanSearchValue = ltrim($value, '#');
        $stmt = $conn->prepare(
            "SELECT *, '$table' AS type FROM `$table` WHERE `$field` LIKE ?"
        );
        if (!$stmt) {
            continue;
        }
        $search = '%' . $cleanSearchValue . '%';
        $stmt->bind_param("s", $search);
    } else {
        $stmt = $conn->prepare(
            "SELECT *, '$table' AS type FROM `$table` WHERE TRIM(`$field`) = TRIM(?)"
        );
        if (!$stmt) {
            continue;
        }
        $stmt->bind_param("s", $value);
    }

    $stmt->execute();
    $res = $stmt->get_result();

    while ($row = $res->fetch_assoc()) {
        $row = attachRowMediaUrls($row, $table, $proxyBase);
        $results[] = $row;
    }

    $stmt->close();
}

echo json_encode($results, JSON_UNESCAPED_UNICODE);
$conn->close();
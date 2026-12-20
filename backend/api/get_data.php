<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

include __DIR__ . "/db.php";

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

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

try {
    $conn = new mysqli($host, $user, $pass, $db);
    $conn->set_charset("utf8mb4");

    $zhmaray_tomar = isset($_GET['zhmaray_tomar']) ? trim((string)$_GET['zhmaray_tomar']) : '';
    $proxyBase = buildProxyBaseUrl();

    // لیستی تەیبڵەکان (لەگەڵ خشتەی بەڵگەنامە file)
    $tables = ["govar", "rojname", "photos", "nama", "file"];
    $result_data = [];

    foreach ($tables as $table) {
        if ($zhmaray_tomar !== '') {
            $stmt = $conn->prepare("SELECT * FROM `$table` WHERE `zhmaray_tomar` = ?");
            $stmt->bind_param("s", $zhmaray_tomar);
            $stmt->execute();
            $res = $stmt->get_result();
            $rows = $res->fetch_all(MYSQLI_ASSOC);
            $stmt->close();
        } else {
            $res = $conn->query("SELECT * FROM `$table`");
            $rows = $res ? $res->fetch_all(MYSQLI_ASSOC) : [];
        }

        $result_data[$table] = array_map(
            fn(array $row) => attachRowMediaUrls($row, $table, $proxyBase),
            $rows
        );
    }

    echo json_encode($result_data, JSON_UNESCAPED_UNICODE);
    $conn->close();
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "Database query failed: " . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
?>
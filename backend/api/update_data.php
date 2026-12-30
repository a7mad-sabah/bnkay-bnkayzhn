<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

include __DIR__ . "/db.php";
require_once __DIR__ . "/storage_config.php";

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

function resolveFolderForTable(string $table, string $column = ""): string {
    $t = strtolower(trim($table));
    $c = strtolower(trim($column));

    if ($c === "balganama" || $t === "file" || $t === "files") {
        return "file";
    }
    if ($t === "videos") return "video";
    if ($t === "paragraphs") return "paragraph";
    if ($t === "manuscripts") return "dastnows";
    if ($t === "audios") return "deng";
    if ($t === "books") return "keteb";

    return $t !== "" ? $t : "file";
}

function normalizeMediaRelPath(string $raw, string $folderName): string {
    $clean = trim($raw);
    if ($clean === "" || strtolower($clean) === "null") {
        return "";
    }

    if (stripos($clean, "get_file.php?file=") !== false) {
        $query = parse_url($clean, PHP_URL_QUERY);
        if (is_string($query)) {
            parse_str($query, $params);
            if (!empty($params['file'])) {
                $clean = (string)$params['file'];
            }
        }
    }

    $pathPart = parse_url($clean, PHP_URL_PATH);
    $clean = is_string($pathPart) && $pathPart !== "" ? $pathPart : $clean;
    $clean = rawurldecode($clean);
    $clean = str_replace("\\", "/", $clean);
    $clean = preg_replace('#^(/+|\.\./)+#', '', $clean);
    $clean = preg_replace('#^(api/)?uploads/#i', '', $clean);
    $clean = preg_replace('#^(files|balganama)/#i', 'file/', $clean);

    if ($folderName !== "" && stripos($clean, $folderName . "/") === 0) {
        $clean = substr($clean, strlen($folderName) + 1);
    }

    return trim($clean, "/");
}

function decodeMediaList($raw): array {
    if (empty($raw)) {
        return [];
    }
    if (is_array($raw)) {
        $items = $raw;
    } else {
        $trimmed = trim((string)$raw);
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

    $result = [];
    foreach ($items as $item) {
        if (is_array($item)) {
            $val = (string)($item['url'] ?? $item['path'] ?? $item['name'] ?? '');
        } else {
            $val = (string)$item;
        }
        $val = trim($val);
        if ($val !== "" && strtolower($val) !== "null") {
            $result[] = $val;
        }
    }
    return array_values(array_unique($result));
}

try {
    $conn = new mysqli($host, $user, $pass, $db);
    $conn->set_charset("utf8mb4");

    $allowed_tables = ["govar", "rojname", "photos", "nama", "file"];
    $media_columns = ["balganama", "file_path"];

    $rawJsonBody = file_get_contents("php://input");
    $jsonData = json_decode($rawJsonBody, true);
    $is_multipart = isset($_POST['table']) || isset($_POST['fields']) || !empty($_FILES);

    if ($is_multipart) {
        $table = isset($_POST['table']) ? trim((string)$_POST['table']) : null;
        $id = isset($_POST['id']) ? intval($_POST['id']) : 0;
        $fields_raw = $_POST['fields'] ?? [];
        $fields = is_string($fields_raw) ? (json_decode($fields_raw, true) ?? []) : (array)$fields_raw;

        $deleted_balganama = decodeMediaList($_POST['deleted_balganama'] ?? []);
        $deleted_media_raw = $_POST['deleted_media'] ?? [];
        $deleted_media_map = is_string($deleted_media_raw)
            ? (json_decode($deleted_media_raw, true) ?? [])
            : (array)$deleted_media_raw;
    } else {
        $data = is_array($jsonData) ? $jsonData : [];
        $table = isset($data['table']) ? trim((string)$data['table']) : null;
        $id = isset($data['id']) ? intval($data['id']) : 0;
        $fields = isset($data['fields']) && is_array($data['fields']) ? $data['fields'] : [];

        $deleted_balganama = decodeMediaList($data['deleted_balganama'] ?? []);
        $deleted_media_map = isset($data['deleted_media']) && is_array($data['deleted_media'])
            ? $data['deleted_media']
            : [];
    }

    if (!$table || $id <= 0 || !is_array($fields) || empty($fields) || !in_array($table, $allowed_tables, true)) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "error" => "Required fields are missing or invalid table"
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // خوێندنەوەی ڕیکۆردی ئێستا
    $currentRow = [];
    $selCur = $conn->prepare("SELECT * FROM `$table` WHERE `id` = ? LIMIT 1");
    $selCur->bind_param("i", $id);
    $selCur->execute();
    $resCur = $selCur->get_result();
    if ($r = $resCur->fetch_assoc()) {
        $currentRow = $r;
    }
    $selCur->close();

    if (empty($currentRow)) {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "error" => "Record not found"
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $storageRootReal = realpath(ARCHIVE_STORAGE_ROOT);
    $rootPrefix = $storageRootReal ? rtrim($storageRootReal, "\\/") . DIRECTORY_SEPARATOR : '';

    // کۆکردنەوەی هەموو فایلە سڕاوەکان بەپێی خانە
    $deletedByColumn = [];
    foreach ($media_columns as $col) {
        $deletedByColumn[$col] = [];
    }

    if (!empty($deleted_balganama)) {
        $deletedByColumn["balganama"] = array_merge($deletedByColumn["balganama"], $deleted_balganama);
    }

    foreach ($deleted_media_map as $colKey => $items) {
        $colName = strtolower(trim((string)$colKey));
        if (!in_array($colName, $media_columns, true)) {
            $colName = "balganama";
        }
        $deletedByColumn[$colName] = array_merge($deletedByColumn[$colName], decodeMediaList($items));
    }

    // سڕینەوەی فیزیکی فایلە دیاریکراوەکان لە دیسک
    $deletedDiskFiles = [];
    foreach ($deletedByColumn as $colName => $items) {
        $folderName = resolveFolderForTable($table, $colName);
        $baseSectionDir = rtrim(getArchiveUploadDir($folderName), "/\\");

        foreach (array_unique($items) as $delName) {
            $rel = normalizeMediaRelPath((string)$delName, $folderName);
            if ($rel === "" || $rel === "." || $rel === "..") {
                continue;
            }
            $candidate = $baseSectionDir . DIRECTORY_SEPARATOR . str_replace("/", DIRECTORY_SEPARATOR, $rel);
            $realFile = realpath($candidate);
            if ($realFile && $rootPrefix !== '' && strpos($realFile, $rootPrefix) === 0 && is_file($realFile)) {
                if (@unlink($realFile)) {
                    $deletedDiskFiles[] = $rel;
                }
            }
        }
    }

    // دۆزینەوەی فۆڵدەری ڕیکۆرد بۆ بارکردنی فایلە نوێیەکان
    $defaultFolder = resolveFolderForTable($table, "balganama");
    if ($table === "file") {
        $recordFolderKey = trim((string)($fields['znciray_gshti'] ?? $currentRow['znciray_gshti'] ?? ""));
    } else {
        $recordFolderKey = trim((string)($currentRow['zhmaray_tomar'] ?? $fields['zhmaray_tomar'] ?? $id));
    }
    $recordFolder = sanitizeArchiveFolderName($recordFolderKey, (string)$id);

    $allowed_ext = ["jpg", "jpeg", "png", "webp", "gif", "bmp", "pdf"];
    $uploadedByColumn = [];

    foreach ($media_columns as $colName) {
        $uploadedByColumn[$colName] = [];
        if (empty($_FILES[$colName]['name']) || !is_array($_FILES[$colName]['name'])) {
            continue;
        }

        $colFolder = resolveFolderForTable($table, $colName);
        $targetDir = rtrim(getArchiveUploadDir($colFolder, $recordFolder), "/\\") . DIRECTORY_SEPARATOR;

        foreach ($_FILES[$colName]['name'] as $i => $origName) {
            if (($_FILES[$colName]['error'][$i] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_OK) {
                $ext = strtolower(pathinfo((string)$origName, PATHINFO_EXTENSION));
                if (in_array($ext, $allowed_ext, true)) {
                    $prefix = $colName === "balganama" ? "balg_" : "media_";
                    $newName = uniqid($prefix, true) . "." . $ext;
                    $tmpName = $_FILES[$colName]['tmp_name'][$i];
                    if (is_uploaded_file($tmpName) && move_uploaded_file($tmpName, $targetDir . $newName)) {
                        $uploadedByColumn[$colName][] = $recordFolder . "/" . $newName;
                    }
                }
            }
        }
    }

    // ڕێکخستنی لیستی کۆتایی بۆ هەموو خانە میدیاییەکانی خشتەکە
    foreach ($media_columns as $colName) {
        $hasColumnInRow = array_key_exists($colName, $currentRow);
        $hasColumnInFields = array_key_exists($colName, $fields);
        $hasDeleted = !empty($deletedByColumn[$colName]);
        $hasUploaded = !empty($uploadedByColumn[$colName]);

        if (!$hasColumnInRow && !$hasColumnInFields && !$hasDeleted && !$hasUploaded) {
            continue;
        }

        $colFolder = resolveFolderForTable($table, $colName);
        $baseList = [];

        if ($hasColumnInFields) {
            $baseList = decodeMediaList($fields[$colName]);
        } elseif ($hasColumnInRow) {
            $baseList = decodeMediaList($currentRow[$colName]);
        }

        $deletedSet = array_values(array_filter(array_map(
            fn($n) => normalizeMediaRelPath((string)$n, $colFolder),
            $deletedByColumn[$colName]
        )));

        $remainingList = array_values(array_filter(
            $baseList,
            fn($item) => !in_array(normalizeMediaRelPath((string)$item, $colFolder), $deletedSet, true)
        ));

        if ($hasUploaded) {
            $remainingList = array_values(array_unique(array_merge($remainingList, $uploadedByColumn[$colName])));
        }

        $fields[$colName] = json_encode($remainingList, JSON_UNESCAPED_UNICODE);
    }

    // دوورخستنەوەی کلیلە پارێزراوەکان
    $protected_keys = ["id", "zhmaray_tomar", "files"];
    $set = [];
    $types = '';
    $values = [];

    foreach ($fields as $key => $value) {
        if (in_array($key, $protected_keys, true)) {
            continue;
        }
        if (!preg_match('/^[a-zA-Z0-9_]+$/', (string)$key)) {
            continue;
        }
        if ($table !== "file" && $key === "balganama" && !array_key_exists("balganama", $currentRow)) {
            continue;
        }
        if (!array_key_exists($key, $currentRow)) {
            continue;
        }

        if (is_array($value)) {
            $value = json_encode($value, JSON_UNESCAPED_UNICODE);
        }

        if (in_array($key, ["rozhi_krdnawa", "rozhi_daxstn", "rozh"], true) && trim((string)$value) === "") {
            $value = null;
        }

        $set[] = "`$key` = ?";
        $types .= 's';
        $values[] = $value;
    }

    if (empty($set)) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "error" => "No updatable fields provided"
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $values[] = $id;
    $types .= 'i';

    $sql = "UPDATE `$table` SET " . implode(", ", $set) . " WHERE `id` = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param($types, ...$values);
    $stmt->execute();
    $stmt->close();
    $conn->close();

    echo json_encode([
        "success" => true,
        "message" => "Data updated successfully",
        "deleted_files" => array_values(array_unique($deletedDiskFiles))
    ], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "error" => "Update operation failed: " . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
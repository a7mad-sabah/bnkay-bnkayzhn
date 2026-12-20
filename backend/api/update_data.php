<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

include __DIR__ . "/db.php";
require_once __DIR__ . "/storage_config.php";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error], JSON_UNESCAPED_UNICODE));
}
$conn->set_charset("utf8mb4");

$allowed_tables = ["govar", "rojname", "photos", "nama", "file"];

$is_multipart = isset($_POST['table']) || isset($_POST['fields']);
if ($is_multipart) {
    $table = $_POST['table'] ?? null;
    $id = isset($_POST['id']) ? intval($_POST['id']) : null;
    $fields_raw = $_POST['fields'] ?? [];
    $fields = is_string($fields_raw) ? json_decode($fields_raw, true) : (array)$fields_raw;
} else {
    $data = json_decode(file_get_contents("php://input"), true) ?? [];
    $table = $data['table'] ?? null;
    $id = isset($data['id']) ? intval($data['id']) : null;
    $fields = isset($data['fields']) && is_array($data['fields']) ? $data['fields'] : [];
}

if (!$table || !$id || empty($fields) || !in_array($table, $allowed_tables, true)) {
    die(json_encode(["error" => "Required fields are missing or invalid table"], JSON_UNESCAPED_UNICODE));
}

// خوێندنەوەی ڕیکۆردی ئێستا بۆ دۆزینەوەی فۆڵدەری تایبەت و فایلەکانی
$currentRow = [];
$selCur = $conn->prepare("SELECT * FROM `$table` WHERE `id` = ? LIMIT 1");
if ($selCur) {
    $selCur->bind_param("i", $id);
    $selCur->execute();
    $resCur = $selCur->get_result();
    if ($r = $resCur->fetch_assoc()) {
        $currentRow = $r;
    }
    $selCur->close();
}

$folderName = ($table === "file") ? "file" : $table;
$baseSectionDir = rtrim(getArchiveUploadDir($folderName), "/\\");
$storageRootReal = realpath(ARCHIVE_STORAGE_ROOT);

$recordFolderKey = "";
if ($table === "file") {
    $recordFolderKey = trim((string)($fields['znciray_gshti'] ?? $currentRow['znciray_gshti'] ?? ""));
} else {
    $recordFolderKey = trim((string)($currentRow['zhmaray_tomar'] ?? $fields['zhmaray_tomar'] ?? $id));
}
$recordFolder = sanitizeArchiveFolderName($recordFolderKey, (string)$id);

// وەرگرتنی لیستی وێنە سڕاوەکان و سڕینەوەیان لەناو D:/uploads/<section>/...
$deleted_balganama = [];
if (isset($_POST['deleted_balganama'])) {
    $decDel = json_decode($_POST['deleted_balganama'], true);
    if (is_array($decDel)) {
        $deleted_balganama = $decDel;
    }
}

$deleted_media_map = [];
if (isset($_POST['deleted_media'])) {
    $decMap = json_decode($_POST['deleted_media'], true);
    if (is_array($decMap)) {
        $deleted_media_map = $decMap;
    }
}

$allDeletedNames = $deleted_balganama;
foreach ($deleted_media_map as $items) {
    if (is_array($items)) {
        $allDeletedNames = array_merge($allDeletedNames, $items);
    }
}

$normalizeRelPath = function (string $raw) use ($folderName): string {
    $clean = trim(str_replace("\\", "/", $raw));
    $clean = preg_replace('#^(/+|\.\./)+#', '', $clean);
    $clean = preg_replace('#^(api/)?uploads/#i', '', $clean);
    if (stripos($clean, $folderName . "/") === 0) {
        $clean = substr($clean, strlen($folderName) + 1);
    }
    return $clean;
};

foreach (array_unique($allDeletedNames) as $delName) {
    $rel = $normalizeRelPath((string)$delName);
    if ($rel === "") continue;
    $candidate = $baseSectionDir . DIRECTORY_SEPARATOR . str_replace("/", DIRECTORY_SEPARATOR, $rel);
    $realFile = realpath($candidate);
    $rootPrefix = $storageRootReal ? rtrim($storageRootReal, "\\/") . DIRECTORY_SEPARATOR : '';
    if ($realFile && $rootPrefix !== '' && strpos($realFile, $rootPrefix) === 0 && is_file($realFile)) {
        @unlink($realFile);
    }
}

// بارکردنی وێنە نوێیەکانی بەڵگەنامە لەناو ژێرفۆڵدەری تایبەت
$uploaded_balganama = [];
$targetDir = getArchiveUploadDir($folderName, $recordFolder);

if (!empty($_FILES['balganama']['name'][0])) {
    $allowed_ext = ["jpg", "jpeg", "png", "webp", "gif"];
    foreach ($_FILES['balganama']['name'] as $i => $origName) {
        if ($_FILES['balganama']['error'][$i] === 0) {
            $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
            if (in_array($ext, $allowed_ext, true)) {
                $newName = uniqid("balg_", true) . "." . $ext;
                if (move_uploaded_file($_FILES['balganama']['tmp_name'][$i], $targetDir . $newName)) {
                    $uploaded_balganama[] = $recordFolder . "/" . $newName;
                }
            }
        }
    }
}

// ڕێکخستنی لیستی کۆتایی وێنەکانی balganama بۆ خشتەی file
if ($table === "file" && (isset($fields['balganama']) || !empty($uploaded_balganama) || !empty($deleted_balganama))) {
    $baseList = [];

    if (isset($fields['balganama'])) {
        $decodedField = is_string($fields['balganama'])
            ? json_decode($fields['balganama'], true)
            : (array)$fields['balganama'];
        if (is_array($decodedField)) {
            $baseList = $decodedField;
        }
    } elseif (isset($currentRow['balganama'])) {
        $decodedExisting = json_decode($currentRow['balganama'] ?? '[]', true);
        if (is_array($decodedExisting)) {
            $baseList = $decodedExisting;
        }
    }

    $deletedSet = array_map(fn($n) => $normalizeRelPath((string)$n), $deleted_balganama);
    $remainingList = array_values(array_filter(
        $baseList,
        fn($n) => !in_array($normalizeRelPath((string)$n), $deletedSet, true)
    ));

    if (!empty($uploaded_balganama)) {
        $remainingList = array_values(array_unique(array_merge($remainingList, $uploaded_balganama)));
    }

    $fields['balganama'] = json_encode($remainingList, JSON_UNESCAPED_UNICODE);
}

// دوورخستنەوەی کلیلە نەگونجاوەکان بۆ نوێکردنەوە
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
    die(json_encode(["error" => "No updatable fields provided"], JSON_UNESCAPED_UNICODE));
}

$values[] = $id;
$types .= 'i';

$sql = "UPDATE `$table` SET " . implode(", ", $set) . " WHERE `id` = ?";
$stmt = $conn->prepare($sql);
if (!$stmt) {
    die(json_encode(["error" => "Prepare failed: " . $conn->error], JSON_UNESCAPED_UNICODE));
}

$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Data updated successfully"], JSON_UNESCAPED_UNICODE);
} else {
    echo json_encode(["error" => "Execute failed: " . $stmt->error], JSON_UNESCAPED_UNICODE);
}

$stmt->close();
$conn->close();
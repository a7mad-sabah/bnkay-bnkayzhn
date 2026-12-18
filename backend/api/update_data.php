<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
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

// فۆڵدەری سەرەکی لەناو D:/uploads/
$folderName = ($table === "file") ? "file" : $table;
$dir = getArchiveUploadDir($folderName);

// وەرگرتنی لیستی وێنە سڕاوەکان و سڕینەوەیان لە D:/uploads/...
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

foreach (array_unique($allDeletedNames) as $delName) {
    $safeName = basename((string)$delName);
    $filePath = $dir . $safeName;
    if ($safeName !== "" && is_file($filePath)) {
        @unlink($filePath);
    }
}

// بارکردنی وێنە نوێیەکانی بەڵگەنامە بۆ ناو D:/uploads/file/
$uploaded_balganama = [];
if (!empty($_FILES['balganama']['name'][0])) {
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }
    $allowed_ext = ["jpg", "jpeg", "png", "webp", "gif"];
    foreach ($_FILES['balganama']['name'] as $i => $origName) {
        if ($_FILES['balganama']['error'][$i] === 0) {
            $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
            if (in_array($ext, $allowed_ext, true)) {
                $newName = uniqid("balg_", true) . "." . $ext;
                if (move_uploaded_file($_FILES['balganama']['tmp_name'][$i], $dir . $newName)) {
                    $uploaded_balganama[] = $newName;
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
    } else {
        $sel = $conn->prepare("SELECT `balganama` FROM `file` WHERE `id` = ?");
        if ($sel) {
            $sel->bind_param("i", $id);
            $sel->execute();
            $res = $sel->get_result();
            if ($row = $res->fetch_assoc()) {
                $decodedExisting = json_decode($row['balganama'] ?? '[]', true);
                if (is_array($decodedExisting)) {
                    $baseList = $decodedExisting;
                }
            }
            $sel->close();
        }
    }

    $deletedSet = array_map(fn($n) => basename((string)$n), $deleted_balganama);
    $remainingList = array_values(array_filter(
        $baseList,
        fn($n) => !in_array(basename((string)$n), $deletedSet, true)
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

    // بەتاڵکردنی بەرواری DATE بۆ null تا لە MySQL کێشە دروست نەکات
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
?>

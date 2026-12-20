<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

include "db.php";
require_once "storage_config.php";
$conn->set_charset("utf8mb4");

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "DB error"], JSON_UNESCAPED_UNICODE);
    exit;
}

function generateUniqueTomarNumber($conn, $min = 100000, $max = 999999) {
    $maxAttempts = 30;
    for ($i = 0; $i < $maxAttempts; $i++) {
        $candidate = (string)random_int($min, $max);
        $chk = $conn->prepare("SELECT 1 FROM `file` WHERE `zhmaray_tomar` = ? LIMIT 1");
        if (!$chk) {
            return $candidate;
        }
        $chk->bind_param("s", $candidate);
        $chk->execute();
        $chk->store_result();
        $exists = $chk->num_rows > 0;
        $chk->close();

        if (!$exists) {
            return $candidate;
        }
    }
    return (string)(random_int($min, $max) . random_int(10, 99));
}

function sanitizeSeriesFolder(string $value): string {
    $clean = trim($value);
    $clean = preg_replace('/[\\\\\/:*?"<>|]+/u', '-', $clean);
    $clean = preg_replace('/\s+/u', '_', $clean);
    $clean = trim($clean, " .");
    return $clean !== '' ? $clean : 'unsorted';
}

function decodeBalganamaList($raw): array {
    if (is_array($raw)) {
        return array_values(array_filter(array_map('strval', $raw)));
    }
    if (!is_string($raw) || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) {
        return array_values(array_filter(array_map('strval', $decoded)));
    }
    return [];
}

$farmanga = trim($_POST['farmanga'] ?? "");
$zhmaray_farmanga = trim($_POST['zhmaray_farmanga'] ?? "");
$zhmaray_polenkrdn = trim($_POST['zhmaray_polenkrdn'] ?? "");
$shwen = trim($_POST['shwen'] ?? "");
$klili_shwen = trim($_POST['klili_shwen'] ?? "");

$znciray_gshti = trim($_POST['znciray_gshti'] ?? "");
if ($znciray_gshti === "") {
    $znciray_gshti = $klili_shwen . $zhmaray_farmanga . "-" . $zhmaray_polenkrdn;
}
$seriesFolder = sanitizeSeriesFolder($znciray_gshti);

$nawnishani_balganama = trim($_POST['nawnishani_balganama'] ?? "");
$zhmaray_para = trim($_POST['zhmaray_para'] ?? "");
$tebini = trim($_POST['tebini'] ?? "");

$rozhi_krdnawa = !empty($_POST['rozhi_krdnawa']) ? $_POST['rozhi_krdnawa'] : null;
$rozhi_daxstn = !empty($_POST['rozhi_daxstn']) ? $_POST['rozhi_daxstn'] : null;
$rozh = !empty($_POST['rozh']) ? $_POST['rozh'] : date("Y-m-d");

$raw_babatakan = $_POST['babatakan'] ?? "";
$babatakan_parts = preg_split('/[،,]+/u', $raw_babatakan);
$cleaned_babatakan = [];
foreach ($babatakan_parts as $item) {
    $clean = trim(str_replace('#', '', $item));
    if ($clean !== "") {
        $cleaned_babatakan[] = $clean;
    }
}
$babatakan = implode("، ", $cleaned_babatakan);

$puxta = trim($_POST['puxta'] ?? "");
$rekxar = trim($_POST['rekxar'] ?? "");

$recordId = isset($_POST['record_id']) ? (int)$_POST['record_id'] : 0;
$appendFiles = (($_POST['append_files'] ?? '') === '1') && $recordId > 0;
$importFromD = (($_POST['import_from_d'] ?? '') === '1');

/* فۆڵدەری مەبەست لە storage_config.php */
$baseDir = rtrim((string)getArchiveUploadDir("file"), "\\/");
$dir = $baseDir . DIRECTORY_SEPARATOR . $seriesFolder . DIRECTORY_SEPARATOR;

if (!is_dir($dir) && !mkdir($dir, 0777, true) && !is_dir($dir)) {
    echo json_encode([
        "status" => "error",
        "message" => "نەتوانرا فۆڵدەری زنجیرەی گشتی دروست بکرێت"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$allowed_ext = ["jpg", "jpeg", "png", "webp", "gif", "pdf"];
$new_paths = [];

/* ١) ئەگەر ئیمپۆرتی ڕاستەوخۆ لە درایڤی D بوو */
if ($importFromD) {
    $rawFolderName = basename(trim($_POST['folder_name'] ?? $seriesFolder));
    $dBaseDir = 'D:\\archive_files'; // ڕێگەی فۆڵدەرەکەت لە D:
    $sourceDir = $dBaseDir . DIRECTORY_SEPARATOR . $rawFolderName;

    if ($rawFolderName === '' || !is_dir($sourceDir)) {
        echo json_encode([
            "status" => "error",
            "message" => "فۆڵدەری {$rawFolderName} لە {$dBaseDir} نەدۆزرایەوە"
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $entries = scandir($sourceDir);
    $sourceFiles = [];
    foreach ($entries as $entry) {
        if ($entry === '.' || $entry === '..') continue;
        $fullPath = $sourceDir . DIRECTORY_SEPARATOR . $entry;
        if (!is_file($fullPath)) continue;
        $ext = strtolower(pathinfo($entry, PATHINFO_EXTENSION));
        if (in_array($ext, $allowed_ext, true)) {
            $sourceFiles[] = $entry;
        }
    }
    natsort($sourceFiles);

    foreach ($sourceFiles as $origName) {
        $safeName = basename($origName);
        $src = $sourceDir . DIRECTORY_SEPARATOR . $safeName;
        $ext = strtolower(pathinfo($safeName, PATHINFO_EXTENSION));
        $newName = uniqid("balg_", true) . "." . $ext;
        if (@copy($src, $dir . $newName)) {
            $new_paths[] = $seriesFolder . "/" . $newName;
        }
    }

    if (count($new_paths) === 0) {
        echo json_encode([
            "status" => "error",
            "message" => "هیچ فایلێک لە فۆڵدەرەکەی D: کۆپی نەکرا"
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
} else {
    /* ٢) بارکردنی فایلەکانی $_FILES */
    if (!empty($_FILES['balganama']['name'][0])) {
        foreach ($_FILES['balganama']['name'] as $i => $origName) {
            if ($_FILES['balganama']['error'][$i] === 0) {
                $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
                if (in_array($ext, $allowed_ext, true)) {
                    $newName = uniqid("balg_", true) . "." . $ext;
                    if (move_uploaded_file($_FILES['balganama']['tmp_name'][$i], $dir . $newName)) {
                        $new_paths[] = $seriesFolder . "/" . $newName;
                    }
                }
            }
        }
    }
}

/* ئەگەر بەشی دووەم یان زیاتری Batch بوو -> UPDATE بۆ هەمان ڕیکۆرد */
if ($appendFiles) {
    $sel = $conn->prepare("SELECT `balganama`, `zhmaray_tomar` FROM `file` WHERE `id` = ? LIMIT 1");
    if (!$sel) {
        echo json_encode(["status" => "error", "message" => "SQL Select Error: " . $conn->error], JSON_UNESCAPED_UNICODE);
        exit;
    }
    $sel->bind_param("i", $recordId);
    $sel->execute();
    $res = $sel->get_result();
    $existingRow = $res ? $res->fetch_assoc() : null;
    $sel->close();

    if (!$existingRow) {
        echo json_encode(["status" => "error", "message" => "ڕیکۆردی سەرەکی نەدۆزرایەوە بۆ زیادکردن"], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $mergedPaths = array_merge(decodeBalganamaList($existingRow['balganama']), $new_paths);
    $mergedJson = json_encode($mergedPaths, JSON_UNESCAPED_UNICODE);
    $existingTomar = (string)$existingRow['zhmaray_tomar'];

    $upd = $conn->prepare("UPDATE `file` SET `balganama` = ? WHERE `id` = ?");
    if (!$upd) {
        echo json_encode(["status" => "error", "message" => "SQL Update Error: " . $conn->error], JSON_UNESCAPED_UNICODE);
        exit;
    }
    $upd->bind_param("si", $mergedJson, $recordId);

    if ($upd->execute()) {
        echo json_encode([
            "status" => "success",
            "imported_count" => count($mergedPaths),
            "data" => [
                "id" => $recordId,
                "zhmaray_tomar" => $existingTomar,
                "znciray_gshti" => $znciray_gshti,
                "folder" => $seriesFolder,
                "balganama" => $mergedPaths
            ]
        ], JSON_UNESCAPED_UNICODE);
    } else {
        echo json_encode(["status" => "error", "message" => "Update Error: " . $upd->error], JSON_UNESCAPED_UNICODE);
    }
    $upd->close();
    $conn->close();
    exit;
}

/* دروستکردنی ڕیکۆردی نوێ (بەشی یەکەم یان ئیمپۆرتی D:) */
$balganama = json_encode($new_paths, JSON_UNESCAPED_UNICODE);
$zhmaray_tomar = generateUniqueTomarNumber($conn);

$stmt = $conn->prepare("
    INSERT INTO `file` (
        `farmanga`,
        `zhmaray_farmanga`,
        `zhmaray_polenkrdn`,
        `shwen`,
        `klili_shwen`,
        `znciray_gshti`,
        `nawnishani_balganama`,
        `zhmaray_para`,
        `tebini`,
        `rozhi_krdnawa`,
        `rozhi_daxstn`,
        `babatakan`,
        `puxta`,
        `rekxar`,
        `rozh`,
        `balganama`,
        `zhmaray_tomar`
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
");

if (!$stmt) {
    echo json_encode(["status" => "error", "message" => "SQL Prepare Error: " . $conn->error], JSON_UNESCAPED_UNICODE);
    exit;
}

$stmt->bind_param(
    "sssssssssssssssss",
    $farmanga,
    $zhmaray_farmanga,
    $zhmaray_polenkrdn,
    $shwen,
    $klili_shwen,
    $znciray_gshti,
    $nawnishani_balganama,
    $zhmaray_para,
    $tebini,
    $rozhi_krdnawa,
    $rozhi_daxstn,
    $babatakan,
    $puxta,
    $rekxar,
    $rozh,
    $balganama,
    $zhmaray_tomar
);

if ($stmt->execute()) {
    $insertedId = $conn->insert_id;
    echo json_encode([
        "status" => "success",
        "imported_count" => count($new_paths),
        "data" => [
            "id" => $insertedId,
            "zhmaray_tomar" => $zhmaray_tomar,
            "znciray_gshti" => $znciray_gshti,
            "folder" => $seriesFolder,
            "balganama" => $new_paths
        ]
    ], JSON_UNESCAPED_UNICODE);
} else {
    echo json_encode(["status" => "error", "message" => "Execute Error: " . $stmt->error], JSON_UNESCAPED_UNICODE);
}

$stmt->close();
$conn->close();
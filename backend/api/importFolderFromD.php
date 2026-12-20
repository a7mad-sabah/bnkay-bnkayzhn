<?php
header('Content-Type: application/json; charset=utf-8');

include __DIR__ . "/db.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'تەنها POST ڕێگەپێدراوە'], JSON_UNESCAPED_UNICODE);
    exit;
}

$rawFolder = trim($_POST['folder_name'] ?? $_POST['znciray_gshti'] ?? '');
$folderName = basename($rawFolder);

if ($folderName === '' || !preg_match('/^[\p{L}\p{N}_-]+$/u', $folderName)) {
    echo json_encode(['status' => 'error', 'message' => 'ناوی فۆڵدەر / زنجیرەی گشتی دروست نیە'], JSON_UNESCAPED_UNICODE);
    exit;
}

$baseImportDir = 'D:\\archive_files'; // فۆڵدەری سەرەکی لە درایڤی D
$sourceDir = $baseImportDir . DIRECTORY_SEPARATOR . $folderName;

if (!is_dir($sourceDir)) {
    echo json_encode([
        'status' => 'error',
        'message' => "فۆڵدەری {$folderName} لە {$baseImportDir} نەدۆزرایەوە"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$allowedExt = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'tif', 'tiff', 'pdf'];
$entries = scandir($sourceDir);
$sourceFiles = [];

foreach ($entries as $entry) {
    if ($entry === '.' || $entry === '..') continue;
    $fullPath = $sourceDir . DIRECTORY_SEPARATOR . $entry;
    if (!is_file($fullPath)) continue;
    $ext = strtolower(pathinfo($entry, PATHINFO_EXTENSION));
    if (in_array($ext, $allowedExt, true)) {
        $sourceFiles[] = $entry;
    }
}

natsort($sourceFiles);
$sourceFiles = array_values($sourceFiles);

if (count($sourceFiles) === 0) {
    echo json_encode(['status' => 'error', 'message' => 'هیچ وێنە یان PDFـێک لە ناو فۆڵدەرەکەدا نیە'], JSON_UNESCAPED_UNICODE);
    exit;
}

$targetDir = __DIR__ . '/uploads/file/' . $folderName;
if (!is_dir($targetDir) && !mkdir($targetDir, 0775, true)) {
    echo json_encode(['status' => 'error', 'message' => 'نەتوانرا فۆڵدەری مەبەست دروست بکرێت'], JSON_UNESCAPED_UNICODE);
    exit;
}

$storedPaths = [];
$failedFiles = [];

foreach ($sourceFiles as $fileName) {
    $safeName = basename($fileName);
    $src = $sourceDir . DIRECTORY_SEPARATOR . $safeName;
    $dst = $targetDir . DIRECTORY_SEPARATOR . $safeName;

    if (@copy($src, $dst)) {
        $storedPaths[] = "file/{$folderName}/{$safeName}";
    } else {
        $failedFiles[] = $safeName;
    }
}

if (count($storedPaths) === 0) {
    echo json_encode(['status' => 'error', 'message' => 'هیچ فایلێک کۆپی نەکرا'], JSON_UNESCAPED_UNICODE);
    exit;
}

$farmanga          = trim($_POST['farmanga'] ?? '');
$zhmaray_farmanga  = trim($_POST['zhmaray_farmanga'] ?? '');
$zhmaray_polenkrdn = trim($_POST['zhmaray_polenkrdn'] ?? '');
$shwen             = trim($_POST['shwen'] ?? '');
$klili_shwen       = trim($_POST['klili_shwen'] ?? '');
$znciray_gshti     = trim($_POST['znciray_gshti'] ?? $folderName);
$nawnishani_balga  = trim($_POST['nawnishani_balganama'] ?? '');
$zhmaray_para      = trim($_POST['zhmaray_para'] ?? (string)count($storedPaths));
$tebini            = trim($_POST['tebini'] ?? '');
$rozhi_krdnawa     = trim($_POST['rozhi_krdnawa'] ?? '');
$rozhi_daxstn      = trim($_POST['rozhi_daxstn'] ?? '');
$babatakan         = trim($_POST['babatakan'] ?? '');
$puxta             = trim($_POST['puxta'] ?? '');
$rekxar            = trim($_POST['rekxar'] ?? '');
$rozh              = trim($_POST['rozh'] ?? date('Y-m-d'));
$balganamaJson     = json_encode($storedPaths, JSON_UNESCAPED_UNICODE);

try {
    // ئەگەر ناوی خشتە یان ستوونەکانت جیاوازە لێرە بیگونجێنە
    $sql = "INSERT INTO files (
        farmanga, zhmaray_farmanga, zhmaray_polenkrdn, shwen, klili_shwen,
        znciray_gshti, nawnishani_balganama, zhmaray_para, tebini,
        rozhi_krdnawa, rozhi_daxstn, babatakan, puxta, rekxar, rozh, balganama
    ) VALUES (
        :farmanga, :zhmaray_farmanga, :zhmaray_polenkrdn, :shwen, :klili_shwen,
        :znciray_gshti, :nawnishani_balganama, :zhmaray_para, :tebini,
        :rozhi_krdnawa, :rozhi_daxstn, :babatakan, :puxta, :rekxar, :rozh, :balganama
    )";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':farmanga'             => $farmanga,
        ':zhmaray_farmanga'     => $zhmaray_farmanga,
        ':zhmaray_polenkrdn'    => $zhmaray_polenkrdn,
        ':shwen'                => $shwen,
        ':klili_shwen'          => $klili_shwen,
        ':znciray_gshti'        => $znciray_gshti,
        ':nawnishani_balganama' => $nawnishani_balga,
        ':zhmaray_para'         => $zhmaray_para,
        ':tebini'               => $tebini,
        ':rozhi_krdnawa'        => $rozhi_krdnawa,
        ':rozhi_daxstn'         => $rozhi_daxstn,
        ':babatakan'            => $babatakan,
        ':puxta'                => $puxta,
        ':rekxar'               => $rekxar,
        ':rozh'                 => $rozh,
        ':balganama'            => $balganamaJson,
    ]);

    $insertId = (int)$pdo->lastInsertId();

    echo json_encode([
        'status'         => 'success',
        'imported_count' => count($storedPaths),
        'failed_files'   => $failedFiles,
        'data'           => [
            'id'            => $insertId,
            'zhmaray_tomar' => $insertId,
            'znciray_gshti' => $znciray_gshti,
        ],
    ], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'status'  => 'error',
        'message' => 'هەڵە لە تۆمارکردنی داتابەیس: ' . $e->getMessage(),
    ], JSON_UNESCAPED_UNICODE);
}
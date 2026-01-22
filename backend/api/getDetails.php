<?php
include __DIR__ . "/db.php";

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

// 🔹 بنکەی سەرەکی لینکەکان (دڵنیابە ئەم لینکە ڕاستە بۆ پڕۆژەکەت)
$BASE_URL = "http://localhost/BINKAI-ZHIN/my-project/backend/";

// 🔹 Params
$type = $_GET['type'] ?? '';
$id   = isset($_GET['id']) ? intval($_GET['id']) : 0;

// 🔹 تەنها ڕێگە بەم تەیبڵانە بدە
$allowed = ['govar', 'rojname','nama','photos'];

if (!in_array($type, $allowed)) {
    echo json_encode(['error' => 'Invalid type']);
    exit;
}

if ($id <= 0) {
    echo json_encode(['error' => 'Invalid ID']);
    exit;
}

// 🔹 دۆزینەوەی داتا
$sql = "SELECT * FROM `$type` WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();

$result = $stmt->get_result();
$data = $result->fetch_assoc();

if (!$data) {
    echo json_encode(null);
    exit;
}

// 🔹 چاککردنی فایلی وێنەکان بۆ ئەوەی ڕاستەوخۆ کار بکەن
if (!empty($data['files'])) {
    $filesArray = json_decode($data['files'], true);
    
    if (is_array($filesArray)) {
        // دیاریکردنی فۆڵدەر بەپێی جۆری تەیبڵەکە
        // ئەگەر وێنەکانت هەمووی لە یەک شوێنە، دەتوانیت تەنها بنووسیت 'uploads/'
        $subFolder = ($type === 'govar') ? "uploads/govar/" : "uploads/rojname/";
        
        $fullPaths = [];
        foreach ($filesArray as $fileName) {
            // دروستکردنی لینکی تەواو بۆ هەر وێنەیەک
            $fullPaths[] = $BASE_URL . $subFolder . $fileName;
        }
        
        // گۆڕینی فایلی ناو داتاکە بۆ لیستە نوێیەکە
        $data['files'] = json_encode($fullPaths, JSON_UNESCAPED_UNICODE);
    }
}

// 🔹 جۆری داتاکە دیاری بکە
$data['type'] = $type;

echo json_encode($data, JSON_UNESCAPED_UNICODE);




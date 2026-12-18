<?php
include __DIR__ . "/db.php";

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

// بنکەی فایلەکانی ناو D:/uploads/ لە ڕێگای Apache Alias
$UPLOADS_URL = "http://localhost/uploads/";

$type = trim($_GET['type'] ?? '');
$id   = isset($_GET['id']) ? intval($_GET['id']) : 0;

$allowed = [
    'govar',
    'rojname',
    'nama',
    'photos',
    'file',
    'files',
    'keteb',
    'dastnows',
    'deng',
    'video',
    'videos',
    'paragraph',
    'paragraphs'
];

if (!in_array($type, $allowed, true)) {
    echo json_encode(['error' => 'Invalid type'], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($id <= 0) {
    echo json_encode(['error' => 'Invalid ID'], JSON_UNESCAPED_UNICODE);
    exit;
}

$sql = "SELECT * FROM `$type` WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();

$result = $stmt->get_result();
$data = $result->fetch_assoc();

if (!$data) {
    echo json_encode(null, JSON_UNESCAPED_UNICODE);
    exit;
}

$hasBalganama = isset($data['balganama'])
    && trim((string)$data['balganama']) !== ''
    && trim((string)$data['balganama']) !== '[]'
    && strtolower(trim((string)$data['balganama'])) !== 'null';

$rawMedia = $hasBalganama
    ? $data['balganama']
    : ($data['files'] ?? ($data['file_path'] ?? null));

$fullPaths = [];

if (!empty($rawMedia)) {
    if (is_array($rawMedia)) {
        $filesArray = $rawMedia;
    } else {
        $trimmedRaw = trim((string)$rawMedia);
        $decoded = json_decode($trimmedRaw, true);
        if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
            $filesArray = $decoded;
        } else {
            $filesArray = preg_split('/[،,]+/u', $trimmedRaw);
        }
    }

    if ($hasBalganama || $type === 'file' || $type === 'files') {
        $subFolder = "file/";
    } elseif ($type === 'video' || $type === 'videos') {
        $subFolder = "video/";
    } elseif ($type === 'paragraph' || $type === 'paragraphs') {
        $subFolder = "paragraph/";
    } else {
        $subFolder = $type . "/";
    }

    foreach ($filesArray as $fileItem) {
        if (is_array($fileItem)) {
            $str = trim((string)($fileItem['url'] ?? $fileItem['path'] ?? $fileItem['name'] ?? ''));
        } else {
            $str = trim((string)$fileItem);
        }

        if ($str === '' || strtolower($str) === 'null') {
            continue;
        }

        if (preg_match('/^https?:\/\//i', $str)) {
            $fullPaths[] = $str;
        } else {
            $cleanRel = preg_replace('#^(\.\./)+|^(api/)?uploads/#i', '', ltrim($str, "/"));
            $cleanRel = preg_replace('#^(files|balganama)/#i', '', $cleanRel);

            if (strpos($cleanRel, $subFolder) === 0) {
                $fullPaths[] = $UPLOADS_URL . $cleanRel;
            } else {
                $fullPaths[] = $UPLOADS_URL . $subFolder . basename($cleanRel);
            }
        }
    }
}

$data['files'] = array_values(array_unique($fullPaths));
$data['type'] = $type;

echo json_encode($data, JSON_UNESCAPED_UNICODE);
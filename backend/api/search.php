<?php
header("Content-Type: application/json");
include __DIR__ . "/db.php";

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// OPTIONS request بۆ CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  exit(0);
}

// گەڕان لە query
$q = trim($_GET['q'] ?? '');

if ($q === '') {
    echo json_encode([]);
    exit;
}

$like = "%$q%";

// SQL query بۆ govar
$sql = "SELECT id, naw, sarnuser, 'govar' AS type 
        FROM govar 
        WHERE naw LIKE ? OR sarnuser LIKE ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $like, $like);
$stmt->execute();
$result = $stmt->get_result();

$data = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
<?php
include __DIR__ . "/db.php";
header("Content-Type: application/json");
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
header("Access-Control-Allow-Origin: *");

$type = $_GET['type'];
$id   = intval($_GET['id']);

$allowed = ['govar','rojnama','keteb'];
if (!in_array($type, $allowed)) {
  echo json_encode(['error' => 'Invalid type']);
  exit;
}

$sql = "SELECT * FROM $type WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();

$result = $stmt->get_result();
echo json_encode($result->fetch_assoc());

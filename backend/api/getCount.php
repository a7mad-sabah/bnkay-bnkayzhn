<?php
include __DIR__ . "/db.php";
header("Content-Type: application/json");
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
header("Access-Control-Allow-Origin: *");

$tables = [
  "govar" => "govar",       // 👈 ناوی تەیبڵ لە DB
  "newspaper" => "rojnama" // 👈 ئەمەش پێویستە ڕاست بێت
];

$data = [];

foreach ($tables as $key => $table) {
  try {
    $sql = "SELECT COUNT(*) AS count FROM `$table`";
    $result = $conn->query($sql);
    $row = $result->fetch_assoc();
    $data[$key] = (int)$row['count'];
  } catch (Exception $e) {
    echo json_encode([
      "status" => "error",
      "message" => "SQL Error in table: $table",
      "details" => $e->getMessage()
    ]);
    exit;
  }
}

echo json_encode([
  "status" => "success",
  "data" => $data
]);

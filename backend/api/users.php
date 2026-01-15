<?php
include "db.php";   // پەیوەندی بە db.php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");  // بۆ React

$result = $conn->query("SELECT * FROM users");
$data = [];

while($row = $result->fetch_assoc()){
  $data[] = $row;
}

echo json_encode($data);

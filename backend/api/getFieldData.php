<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
include "db.php";

$field = $_GET['field'] ?? '';
$value = $_GET['value'] ?? '';

// 🔐 فیلدە ڕێگەپێدراوەکان
$allowedFields = [
  'naw','jori_balga','sal','sarnuser','xawen_imtiyaz',
  'ziman','bash','nuseran','tagekan',
  'photo_type','photographer','capture_location',
  'nusari_nama','jori_nama'
];

if (!in_array($field, $allowedFields)) {
  echo json_encode([]);
  exit;
}

// 📦 هەموو تەیبڵەکان
$tables = ['govar','rojname','nama','photos'];

$allowedTables = [
  "govar"     => ["table" => "govar", "fields" => ["id","naw","zmara"]],
  "rojname"   => ["table" => "rojname", "fields" => ["id","naw","sarnuser"]],
  "keteb"     => ["table" => "keteb", "fields" => ["id","naw","sarnuser"]],
  "dastnows"  => ["table" => "dastnows", "fields" => ["id","naw","sarnuser"]],
  "deng"      => ["table" => "deng", "fields" => ["id","naw","sarnuser"]],
  "photos"    => ["table" => "photos", "fields" => ["id","name","sal"]], // وێنە
  "video"     => ["table" => "video", "fields" => ["id","naw","sarnuser"]],
  "file"      => ["table" => "file", "fields" => ["id","naw","sarnuser"]],
  "paragraph" => ["table" => "paragraph", "fields" => ["id","naw","sarnuser"]],
  "nama"      => ["table" => "nama", "fields" => ["id","nusari_nama","bo_kenardrawa"]], // نامە
];

$results = [];

foreach ($tables as $table) {
  // ⚠️ چێکردنی ئەوەی فیلدەکە لە table ـەکەدا هەبێت
  $check = $conn->query("SHOW COLUMNS FROM `$table` LIKE '$field'");
  if ($check->num_rows === 0) continue;

if (in_array($field, ['nuseran', 'tagekan', 'bash'])) {
  $stmt = $conn->prepare(
    "SELECT *, '$table' AS type FROM `$table` WHERE `$field` LIKE ?"
  );
  $search = '%' . $value . '%';
  $stmt->bind_param("s", $search);
} else {
  $stmt = $conn->prepare(
    "SELECT *, '$table' AS type FROM `$table` WHERE `$field` = ?"
  );
  $stmt->bind_param("s", $value);
}
  $stmt->execute();
  $res = $stmt->get_result();

  while ($row = $res->fetch_assoc()) {
    $results[] = $row;
  }
}

echo json_encode($results, JSON_UNESCAPED_UNICODE);

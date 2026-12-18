<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
include "db.php";

$field = $_GET['field'] ?? '';
$value = trim($_GET['value'] ?? '');

if ($field === '' || $value === '') {
  echo json_encode([], JSON_UNESCAPED_UNICODE);
  exit;
}

// 🔐 فیلدە ڕێگەپێدراوەکان (بەڵگەنامە و بەشەکانی تر)
$allowedFields = [
  'naw', 'jori_balga', 'sal', 'sarnuser', 'xawen_imtiyaz',
  'ziman', 'bash', 'nuseran', 'tagekan',
  'photo_type', 'photographer', 'capture_location',
  'nusari_nama', 'jori_nama',
  'farmanga', 'zhmaray_farmanga', 'zhmaray_polenkrdn',
  'shwen', 'klili_shwen', 'znciray_gshti',
  'nawnishani_balganama', 'babatakan', 'rekxar'
];

if (!in_array($field, $allowedFields, true)) {
  echo json_encode([], JSON_UNESCAPED_UNICODE);
  exit;
}

// 📦 هەموو تەیبڵەکان (بە زیادکردنی file بۆ بەڵگەنامە)
$tables = ['govar', 'rojname', 'nama', 'photos', 'file'];

$likeFields = ['nuseran', 'tagekan', 'bash', 'babatakan'];
$results = [];

foreach ($tables as $table) {
  // ⚠️ دڵنیابوونەوە لەوەی فیلدەکە لە table ـەکەدا هەیە
  $safeField = $conn->real_escape_string($field);
  $check = $conn->query("SHOW COLUMNS FROM `$table` LIKE '$safeField'");
  if (!$check || $check->num_rows === 0) {
    continue;
  }

  if (in_array($field, $likeFields, true)) {
    $cleanSearchValue = ltrim($value, '#');
    $stmt = $conn->prepare(
      "SELECT *, '$table' AS type FROM `$table` WHERE `$field` LIKE ?"
    );
    $search = '%' . $cleanSearchValue . '%';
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

  $stmt->close();
}

echo json_encode($results, JSON_UNESCAPED_UNICODE);
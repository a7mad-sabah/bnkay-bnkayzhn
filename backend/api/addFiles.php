<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

include "db.php";
$conn->set_charset("utf8mb4");
if ($conn->connect_error) {
  echo json_encode(["status"=>"error","message"=>"DB error"]);
  exit;
}

$naw =$_POST['naw'] ?? "";
$jori_fayl =$_POST['jori_fayl'] ?? "";
$sal =$_POST['sal'] ?? "";
$qabare =$_POST['qabare'] ?? "";
$tebini =$_POST['tebini'] ?? "";
$tagekan = strtolower(trim($_POST['tagekan'] ?? ""));
$bashi_fayl =$_POST['bashi_fayl'] ?? "";
$ziman =$_POST['ziman'] ?? "";
$dokhi_amanet =$_POST['dokhi_amanet'] ?? "نیە";

/* files */
$files_arr = [];$dir = "../uploads/files/";
if (!is_dir($dir)) mkdir($dir,0777,true);

if (!empty($_FILES['file_path']['name'][0])) {
  foreach ($_FILES['file_path']['name'] as $i=>$n) {
    if ($_FILES['file_path']['error'][$i]===0) {
      $ext = pathinfo($n,PATHINFO_EXTENSION);
      $name = uniqid("file_",true).".".$ext;
      move_uploaded_file($_FILES['file_path']['tmp_name'][$i], $dir.$name);
      $files_arr[] =$name;
    }
  }
}
$files = json_encode($files_arr, JSON_UNESCAPED_UNICODE);$zhmaray_tomar = rand(1000,9999);

// گۆڕینی ناوی خشتەکە بۆ `file` و ستوونی `zmani_bolge` یان `ziman` بەپێی داتابەیسەکەت
$stmt =$conn->prepare("
INSERT INTO file 
(naw, jori_fayl, sal, qabare, tebini, tagekan, bashi_fayl, file_path, ziman, dokhi_amanet, zhmaray_tomar)
VALUES (?,?,?,?,?,?,?,?,?,?,?)
");

if (!$stmt) {
    echo json_encode(["status" => "error", "message" => "SQL Prepare Error: " . $conn->error]);
    exit;
}

$stmt->bind_param(
  "ssssssssssi",
  $naw, $jori_fayl,$sal, $qabare,$tebini, $tagekan,$bashi_fayl, $files,$ziman, $dokhi_amanet,$zhmaray_tomar
);

if ($stmt->execute()) {
    echo json_encode(["status"=>"success","data"=>["zhmaray_tomar"=>$zhmaray_tomar]]);
} else {
    echo json_encode(["status"=>"error","message"=>"Execute Error: " . $stmt->error]);
}

$stmt->close();$conn->close();
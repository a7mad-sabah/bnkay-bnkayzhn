
<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

include "db.php";
require_once "storage_config.php";
$conn->set_charset("utf8mb4");
if ($conn->connect_error) {
  echo json_encode(["status"=>"error","message"=>"DB error"]);
  exit;
}

$naw = $_POST['naw'] ?? "";
$nusar = $_POST['nusar'] ?? "";
$sal = $_POST['sal'] ?? "";
$jori_destnus = $_POST['jori_destnus'] ?? "";
$tebini = $_POST['tebini'] ?? "";
$tagekan = strtolower(trim($_POST['tagekan'] ?? ""));
$bashi_destnus = $_POST['bashi_destnus'] ?? "";
$ziman = $_POST['ziman'] ?? "";
$dokhi_amanet = $_POST['dokhi_amanet'] ?? "نیە";

/* files */
$files_arr = [];
$dir = getArchiveUploadDir("dastnows");

if (!empty($_FILES['file_path']['name'][0])) {
  foreach ($_FILES['file_path']['name'] as $i=>$n) {
    if ($_FILES['file_path']['error'][$i]===0) {
      $ext = pathinfo($n,PATHINFO_EXTENSION);
      $name = uniqid("man_",true).".".$ext;
      move_uploaded_file($_FILES['file_path']['tmp_name'][$i], $dir.$name);
      $files_arr[] = $name;
    }
  }
}
$files = json_encode($files_arr, JSON_UNESCAPED_UNICODE);
$zhmaray_tomar = rand(1000,9999);

$stmt = $conn->prepare("
INSERT INTO dastnows 
(naw, nusar, sal, jori_destnus, tebini, tagekan, bashi_destnus, file_path, ziman, dokhi_amanet, zhmaray_tomar)
VALUES (?,?,?,?,?,?,?,?,?,?,?)
");

if (!$stmt) {
    echo json_encode(["status" => "error", "message" => "SQL Prepare Error: " . $conn->error]);
    exit;
}

$stmt->bind_param(
  "ssssssssssi",
  $naw, $nusar, $sal, $jori_destnus, $tebini, $tagekan, $bashi_destnus, $files, $ziman, $dokhi_amanet, $zhmaray_tomar
);

if ($stmt->execute()) {
    echo json_encode(["status"=>"success","data"=>["zhmaray_tomar"=>$zhmaray_tomar]]);
} else {
    echo json_encode(["status"=>"error","message"=>"Execute Error: " . $stmt->error]);
}

$stmt->close();
$conn->close();


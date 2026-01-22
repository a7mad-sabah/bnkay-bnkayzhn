<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

$conn = new mysqli("localhost", "root", "", "library_db");
$conn->set_charset("utf8mb4");
if ($conn->connect_error) {
  echo json_encode(["status"=>"error","message"=>"DB error"]);
  exit;
}

$naw = $_POST['naw'] ?? "";
$jori_balga = $_POST['jori_balga'] ?? "";
$sal = $_POST['sal_kat'] ?? "";
$sarnuser = $_POST['sarnuser'] ?? "";
$xawen_imtiyaz = $_POST['xawen_imtiyaz'] ?? "";
$zmara = $_POST['zmara'] ?? "";
$nrx = $_POST['nrx'] ?? "";
$nawnishani_dwom = $_POST['nawnishani_dwom'] ?? "";
$zmara_para = $_POST['zmara_para'] ?? "";
$capxana = $_POST['çapxana'] ?? "";
$bash = $_POST['bash'] ?? "";
$taybatmendi = $_POST['taybatmendi'] ?? "";
$ziman = $_POST['ziman'] ?? "";
$nuseran = $_POST['nuseran'] ?? "";
$dokhi_amanet = $_POST['dokhi_amanet'] ?? "نیە";
$tagekan = strtolower(trim($_POST['tagekan'] ?? ""));

/* files */
$files_arr = [];
$dir = "../uploads/rojname/";
if (!is_dir($dir)) mkdir($dir,0777,true);

if (!empty($_FILES['file_path']['name'][0])) {
  foreach ($_FILES['file_path']['name'] as $i=>$n) {
    if ($_FILES['file_path']['error'][$i]===0) {
      $ext = pathinfo($n,PATHINFO_EXTENSION);
      $name = uniqid("roj_",true).".".$ext;
      move_uploaded_file($_FILES['file_path']['tmp_name'][$i], $dir.$name);
      $files_arr[] = $name;
    }
  }
}
$files = json_encode($files_arr, JSON_UNESCAPED_UNICODE);

$zhmaray_tomar = rand(1000,9999);

$stmt = $conn->prepare("
INSERT INTO rojname
(naw,sal,jori_balga,sarnuser,xawen_imtiyaz,zmara,nrx,
nawnishani_dwom,zmara_para,çapxana,tagekan,bash,
taybatmendi,ziman,nuseran,dokhi_amanet,files,zhmaray_tomar)
VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
");

$stmt->bind_param(
  "sssssssssssssssssi",
  $naw,$sal,$jori_balga,$sarnuser,$xawen_imtiyaz,$zmara,$nrx,
  $nawnishani_dwom,$zmara_para,$capxana,$tagekan,$bash,
  $taybatmendi,$ziman,$nuseran,$dokhi_amanet,$files,$zhmaray_tomar
);

$stmt->execute()
  ? print json_encode(["status"=>"success","data"=>["zhmaray_tomar"=>$zhmaray_tomar]])
  : print json_encode(["status"=>"error","message"=>$stmt->error]);

$stmt->close();
$conn->close();

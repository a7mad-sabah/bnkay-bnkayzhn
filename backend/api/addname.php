<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

/* ===== DB ===== */
$conn = new mysqli("localhost", "root", "", "library_db");
$conn->set_charset("utf8mb4");
if ($conn->connect_error) {
    echo json_encode(["status"=>"error","message"=>"DB error"]);
    exit;
}

/* ===== DATA ===== */
$jori_nerdar         = $_POST['jori_nerdar'] ?? '';
$nusari_nama         = $_POST['nusari_nama'] ?? '';
$bo_kenardrawa       = $_POST['bo_kenardrawa'] ?? '';
$sal                 = $_POST['sal'] ?? '';
$qabare_nama         = $_POST['qabare_nama'] ?? '';
$tebini              = $_POST['tebini'] ?? '';
$shweni_nardni_nama  = $_POST['shweni_nardni_nama'] ?? '';
$jori_nama           = $_POST['jori_nama'] ?? '';
$tagekan             = strtolower(trim($_POST['tagekan'] ?? ''));
$nawarok             = $_POST['nawarok'] ?? '';
$bashi_nama          = $_POST['bashi_nama'] ?? '';
$ziman               = $_POST['ziman'] ?? '';
$dokhi_amanet        = $_POST['dokhi_amanet'] ?? 'نیە';

/* ===== FILE UPLOAD ===== */
$files_arr = [];
$dir = "../uploads/nama/";
if (!is_dir($dir)) mkdir($dir, 0777, true);

if (!empty($_FILES['file_path']['name'][0])) {
    foreach ($_FILES['file_path']['name'] as $i => $fileName) {
        if ($_FILES['file_path']['error'][$i] === 0) {
            $ext = pathinfo($fileName, PATHINFO_EXTENSION);
            $newName = uniqid("nama_", true) . "." . $ext;
            if (move_uploaded_file($_FILES['file_path']['tmp_name'][$i], $dir . $newName)) {
                $files_arr[] = $newName;
            }
        }
    }
}

$files_json = json_encode($files_arr, JSON_UNESCAPED_UNICODE);

/* ===== AUTO ID ===== */
$zhmaray_tomar = rand(1000, 9999);

/* ===== INSERT ===== */
$stmt = $conn->prepare("
INSERT INTO nama
(jori_nerdar, nusari_nama, bo_kenardrawa, sal, qabare_nama, tebini,
shweni_nardni_nama, jori_nama, tagekan, nawarok, bashi_nama,
file_path, ziman, dokhi_amanet, zhmaray_tomar)
VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
");

$stmt->bind_param(
    "ssssssssssssssi",
    $jori_nerdar, $nusari_nama, $bo_kenardrawa, $sal, $qabare_nama, $tebini,
    $shweni_nardni_nama, $jori_nama, $tagekan, $nawarok, $bashi_nama,
    $files_json, $ziman, $dokhi_amanet, $zhmaray_tomar
);

if ($stmt->execute()) {
    echo json_encode([
        "status" => "success",
        "message" => "نامە تۆمارکرا",
        "data" => ["zhmaray_tomar" => $zhmaray_tomar]
    ]);
} else {
    echo json_encode(["status" => "error", "message" => $stmt->error]);
}

$stmt->close();
$conn->close();

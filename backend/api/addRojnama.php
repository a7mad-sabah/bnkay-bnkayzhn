<?php
// Enable CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}
$host = "localhost";
$user = "root";
$pass = "";
$db   = "library_db";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Connection failed"]);
    exit;
}

// دریافت داده‌ها
$naw = $_POST['naw'] ?? "";
$sal_kat = $_POST['sal_kat'] ?? "";
$sarnuser = $_POST['sarnuser'] ?? "";
$xawen_imtiyaz = $_POST['xawen_imtiyaz'] ?? "";
$zmara = $_POST['zmara'] ?? "";
$nrx = $_POST['nrx'] ?? "";
$nawnishani_dwom = $_POST['nawnishani_dwom'] ?? "";
$zmara_para = $_POST['zmara_para'] ?? "";
$çapxana = $_POST['çapxana'] ?? "";
$babatakan = $_POST['babatakan'] ?? "";
$taybatmandyakan = $_POST['taybatmandyakan'] ?? "";
$ziman = $_POST['ziman'] ?? "";
$zmara_tomar = $_POST['zmara_tomar'] ?? "";
$bash = $_POST['bash'] ?? "";
$dokhi_amanat = $_POST['dokhi_amanat'] ?? "نیە";

$stmt = $conn->prepare("INSERT INTO rojnama (naw, sal_kat, sarnuser, xawen_imtiyaz, zmara, nrx, nawnishani_dwom, zmara_para, çapxana, babatakan, taybatmandyakan, ziman, zmara_tomar, bash, dokhi_amanat) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssssissssssssss", $naw, $sal_kat, $sarnuser, $xawen_imtiyaz, $zmara, $nrx, $nawnishani_dwom, $zmara_para, $çapxana, $babatakan, $taybatmandyakan, $ziman, $zmara_tomar, $bash, $dokhi_amanat);

if ($stmt->execute()) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $stmt->error]);
}

$stmt->close();
$conn->close();
?>

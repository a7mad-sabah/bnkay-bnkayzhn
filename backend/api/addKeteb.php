<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

/* ================= DB CONFIG ================= */
$host = "localhost";
$db   = "library_db";
$user = "root";
$pass = "";
$charset = "utf8mb4";

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

$options = [
  PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
  PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  PDO::ATTR_EMULATE_PREPARES   => false,
];

/* ================= CONNECT ================= */
try {
  $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
  echo json_encode([
    "status" => "error",
    "message" => "DB Connection Failed"
  ]);
  exit;
}

/* ================= READ INPUT ================= */
$jory_belge           = $_POST['jory_belge'] ?? null;
$sernasinerr          = $_POST['sernasinerr'] ?? null;
$polenkrdni_kongres   = $_POST['polenkrdni_kongres'] ?? null;
$naw                  = $_POST['naw'] ?? null;
$weshange             = $_POST['weshange'] ?? null;
$salli_weshandin      = $_POST['salli_weshandin'] ?? null;
$weshangeyeki_tr      = $_POST['weshangeyeki_tr'] ?? null;
$lapera_jmwer         = $_POST['lapera_jmwer'] ?? null;
$taybatmendi          = $_POST['taybatmendi'] ?? null;
$yadnashat            = $_POST['yadnashat'] ?? null;
$nasinerr_zyadkrav    = $_POST['nasinerr_zyadkrav'] ?? null;
$babetan              = $_POST['babetan'] ?? null;
$pokhta               = $_POST['pokhta'] ?? null;
$bestary_bemarnama    = $_POST['bestary_bemarnama'] ?? null;
$zmani_bolge          = $_POST['zmani_bolge'] ?? null;

/* ================= INSERT ================= */
try {
  $sql = "INSERT INTO keteb (
    jory_belge,
    sernasinerr,
    polenkrdni_kongres,
    naw,
    weshange,
    salli_weshandin,
    weshangeyeki_tr,
    lapera_jmwer,
    taybatmendi,
    yadnashat,
    nasinerr_zyadkrav,
    babetan,
    pokhta,
    bestary_bemarnama,
    zmani_bolge
  ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)";

  $stmt = $pdo->prepare($sql);
  $stmt->execute([
    $jory_belge,
    $sernasinerr,
    $polenkrdni_kongres,
    $naw,
    $weshange,
    $salli_weshandin,
    $weshangeyeki_tr,
    $lapera_jmwer,
    $taybatmendi,
    $yadnashat,
    $nasinerr_zyadkrav,
    $babetan,
    $pokhta,
    $bestary_bemarnama,
    $zmani_bolge
  ]);

  echo json_encode(["status" => "success"]);
} catch (Exception $e) {
  echo json_encode([
    "status" => "error",
    "message" => $e->getMessage()
  ]);
}

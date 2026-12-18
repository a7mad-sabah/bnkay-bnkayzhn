
<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

/* ================= DB CONFIG ================= */
include "db.php";
require_once "storage_config.php";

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

/* ================= FILE UPLOAD (D:/uploads/keteb/) ================= */
$files_arr = [];
$dir = getArchiveUploadDir("keteb");

if (!empty($_FILES['file_path']['name'][0])) {
  foreach ($_FILES['file_path']['name'] as $i => $origName) {
    if (($_FILES['file_path']['error'][$i] ?? 1) === UPLOAD_ERR_OK) {
      $ext = pathinfo($origName, PATHINFO_EXTENSION);
      $safeExt = $ext ? "." . preg_replace("/[^a-zA-Z0-9]/", "", $ext) : "";
      $newName = uniqid("keteb_", true) . $safeExt;
      if (move_uploaded_file($_FILES['file_path']['tmp_name'][$i], $dir . $newName)) {
        $files_arr[] = $newName;
      }
    }
  }
}
$files_json = json_encode($files_arr, JSON_UNESCAPED_UNICODE);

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
    zmani_bolge,
    file_path
  ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)";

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
    $zmani_bolge,
    $files_json
  ]);

  echo json_encode([
    "status" => "success",
    "data" => [
      "id" => $pdo->lastInsertId(),
      "files" => $files_arr
    ]
  ]);
} catch (Exception $e) {
  echo json_encode([
    "status" => "error",
    "message" => $e->getMessage()
  ]);
}


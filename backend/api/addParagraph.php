<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

include "db.php";
require_once "storage_config.php";

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

$options = [
  PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
  PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
  $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
  echo json_encode([
    "status" => "error",
    "message" => "DB Connection Failed: " . $e->getMessage()
  ]);
  exit;
}

/* ================= FILE UPLOAD (D:/uploads/paragraph/) ================= */
$files_arr = [];
$dir = getArchiveUploadDir("paragraph");

if (!empty($_FILES['file_path']['name'][0])) {
  foreach ($_FILES['file_path']['name'] as $i => $origName) {
    if (($_FILES['file_path']['error'][$i] ?? 1) === UPLOAD_ERR_OK) {
      $ext = pathinfo($origName, PATHINFO_EXTENSION);
      $safeExt = $ext ? "." . preg_replace("/[^a-zA-Z0-9]/", "", $ext) : "";
      $newName = uniqid("para_", true) . $safeExt;
      if (move_uploaded_file($_FILES['file_path']['tmp_name'][$i], $dir . $newName)) {
        $files_arr[] = $newName;
      }
    }
  }
}
$files_json = json_encode($files_arr, JSON_UNESCAPED_UNICODE);

try {
  $stmt = $pdo->prepare(
    "INSERT INTO paragraph (jory_belge, content, source, file_path)
     VALUES (?,?,?,?)"
  );

  $stmt->execute([
    $_POST['jory_belge'] ?? null,
    $_POST['content'] ?? null,
    $_POST['source'] ?? null,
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

<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$host = "localhost";
$db   = "library_db";   // 👈 ناوی داتابەیسەکەت
$user = "root";
$pass = "";
$charset = "utf8mb4";

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

$options = [
  PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
  PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
  $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
  die(json_encode([
    "status" => "error",
    "message" => "DB Connection Failed: " . $e->getMessage()
  ]));
}


try {
  $stmt = $pdo->prepare(
    "INSERT INTO deng (jory_belge, naw, file_path, zmani_bolge, note)
     VALUES (?,?,?,?,?)"
  );

  $stmt->execute([
    $_POST['jory_belge']?? null,
    $_POST['naw']?? null,
    $_POST['file_path']?? null,
    $_POST['zmani_bolge']?? null,
    $_POST['note']?? null,
  ]);

  echo json_encode(["status"=>"success"]);
} catch (Exception $e) {
  echo json_encode(["status"=>"error","message"=>$e->getMessage()]);
}

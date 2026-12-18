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

$photo_type       = $_POST['photo_type'] ?? '';
$name             = $_POST['name'] ?? '';
$sal              = $_POST['sal'] ?? '';
$photographer     = $_POST['photographer'] ?? '';
$capture_location = $_POST['capture_location'] ?? '';
$back_note        = $_POST['back_note'] ?? '';
$photo_place      = $_POST['photo_place'] ?? '';
$description      = $_POST['description'] ?? '';
$owner            = $_POST['owner'] ?? '';
$tagekan          = strtolower(trim($_POST['tagekan'] ?? ''));
$extra_info       = $_POST['extra_info'] ?? '';
$archive_path     = $_POST['archive_path'] ?? '';
$dokhi_amanet     = $_POST['dokhi_amanet'] ?? 'نیە';

/* ===== FILE UPLOAD ===== */
$files_arr = [];
$dir = getArchiveUploadDir("photos");

if (!empty($_FILES['file_path']['name'][0])) {
    foreach ($_FILES['file_path']['name'] as $i => $fileName) {
        if ($_FILES['file_path']['error'][$i] === 0) {
            $ext = pathinfo($fileName, PATHINFO_EXTENSION);
            $newName = uniqid("photo_", true) . "." . $ext;
            if (move_uploaded_file($_FILES['file_path']['tmp_name'][$i], $dir . $newName)) {
                $files_arr[] = $newName;
            }
        }
    }
}

$files_json = json_encode($files_arr, JSON_UNESCAPED_UNICODE);

$zhmaray_tomar = rand(1000, 9999);

$stmt = $conn->prepare("
INSERT INTO photos
(photo_type, name, sal, photographer, capture_location, back_note, photo_place,
description, owner, tagekan, extra_info, archive_path, files, dokhi_amanet, zhmaray_tomar)
VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
");

$stmt->bind_param(
    "ssssssssssssssi",
    $photo_type, $name, $sal, $photographer, $capture_location, $back_note, $photo_place,
    $description, $owner, $tagekan, $extra_info, $archive_path, $files_json, $dokhi_amanet, $zhmaray_tomar
);

if ($stmt->execute()) {
    echo json_encode([
        "status" => "success",
        "message" => "وێنە تۆمارکرا",
        "data" => ["zhmaray_tomar" => $zhmaray_tomar]
    ]);
} else {
    echo json_encode(["status" => "error", "message" => $stmt->error]);
}

$stmt->close();
$conn->close();
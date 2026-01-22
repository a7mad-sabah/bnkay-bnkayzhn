<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

$conn = new mysqli("localhost", "root", "", "library_db");
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

$baseUrl = "http://localhost/BINKAI-ZHIN/my-project/backend/";

$sql = "SELECT id, naw, files FROM govar";
$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {

    $files = json_decode($row['files'], true);
    if (!is_array($files)) $files = [];

    $images = [];
    foreach ($files as $file) {
        if (str_starts_with($file, "http")) {
            $images[] = $file;
        } else {
            $file = ltrim($file, "/");
            $images[] = $baseUrl . $file;
        }
    }

    $data[] = [
        "id"     => $row['id'],
        "title"  => $row['naw'],
        "images" => $images
    ];
}

echo json_encode($data, JSON_UNESCAPED_UNICODE);
$conn->close();

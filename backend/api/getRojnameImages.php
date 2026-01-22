<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

$host = "localhost";
$user = "root";
$pass = "";
$db   = "library_db";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

$baseUrl = "http://localhost/BINKAI-ZHIN/my-project/backend/";

$sql = "SELECT id, naw, files FROM rojname";
$result = $conn->query($sql);

$data = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {

        // files → JSON array
        $files = json_decode($row['files'], true);
        if (!is_array($files)) {
            $files = [];
        }

        // دروستکردنی URL تەواو
        $images = [];
        foreach ($files as $file) {
            $images[] = $baseUrl . $file;
        }

        $data[] = [
            "id"     => $row['id'],
            "title"  => $row['naw'],
            "images" => $images
        ];
    }
}

echo json_encode($data);
$conn->close();

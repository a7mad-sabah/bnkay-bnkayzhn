<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
include "db.php";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

$uploadsBaseUrl = "http://localhost/uploads/rojname/";

$sql = "SELECT id, naw, files FROM rojname";
$result = $conn->query($sql);

$data = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $files = json_decode($row['files'], true);
        if (!is_array($files)) {
            $files = [];
        }

        $images = [];
        foreach ($files as $file) {
            if (!empty($file)) {
                $str = trim((string)$file);
                if (preg_match('/^https?:\/\//i', $str)) {
                    $images[] = $str;
                } else {
                    $images[] = $uploadsBaseUrl . basename($str);
                }
            }
        }

        $data[] = [
            "id"     => $row['id'],
            "title"  => $row['naw'],
            "images" => $images
        ];
    }
}

echo json_encode($data, JSON_UNESCAPED_UNICODE);
$conn->close();
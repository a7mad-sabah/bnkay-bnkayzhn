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

$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$hostHeader = $_SERVER['HTTP_HOST'] ?? 'localhost';
$scriptDir = rtrim(str_replace("\\", "/", dirname($_SERVER['SCRIPT_NAME'] ?? '')), '/');
$proxyBase = $scheme . "://" . $hostHeader . $scriptDir . "/get_file.php?file=";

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
                    $cleanRel = str_replace("\\", "/", $str);
                    $cleanRel = preg_replace('#^(\.\./)+|^(api/)?uploads/#i', '', ltrim($cleanRel, "/"));
                    if (stripos($cleanRel, "rojname/") !== 0) {
                        $cleanRel = "rojname/" . $cleanRel;
                    }
                    $images[] = $proxyBase . rawurlencode($cleanRel);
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
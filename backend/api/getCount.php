<?php

include __DIR__ . "/db.php";

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$tables = [
    "keteb"     => "keteb",
    "rojname"   => "rojname",
    "file"      => "file",
    "dastnows"  => "dastnows",
    "deng"      => "deng",
    "photos"    => "photos",
    "video"     => "video",
    "govar"     => "govar",
    "nama"      => "nama",
    "paragraph" => "paragraph"
];

$data = [];

foreach ($tables as $key => $table) {

    try {

        $sql = "SELECT COUNT(*) AS count FROM `$table`";

        $result = $conn->query($sql);
        $row = $result->fetch_assoc();

        $data[$key] = (int)($row['count'] ?? 0);

    } catch (Exception $e) {

        $data[$key] = 0;

        error_log(
            "getCount.php - Table: {$table} - Error: {$e->getMessage()}"
        );
    }
}

echo json_encode([
    "status" => "success",
    "data"   => $data
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
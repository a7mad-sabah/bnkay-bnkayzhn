
<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

include __DIR__ . "/db.php";
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $conn->set_charset("utf8mb4");

    if ($conn->connect_error) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "DB error"], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $farmanga = [];
    $shwen = [];

    $resFarmanga = $conn->query("
        SELECT DISTINCT TRIM(`farmanga`) AS val
        FROM `file`
        WHERE `farmanga` IS NOT NULL AND TRIM(`farmanga`) != ''
        ORDER BY val ASC
    ");
    if ($resFarmanga) {
        while ($row = $resFarmanga->fetch_assoc()) {
            $farmanga[] = $row['val'];
        }
        $resFarmanga->free();
    }

    $resShwen = $conn->query("
        SELECT DISTINCT TRIM(`shwen`) AS val
        FROM `file`
        WHERE `shwen` IS NOT NULL AND TRIM(`shwen`) != ''
        ORDER BY val ASC
    ");
    if ($resShwen) {
        while ($row = $resShwen->fetch_assoc()) {
            $shwen[] = $row['val'];
        }
        $resShwen->free();
    }

    echo json_encode([
        "status" => "success",
        "data" => [
            "farmanga" => $farmanga,
            "shwen" => $shwen
        ]
    ], JSON_UNESCAPED_UNICODE);

    $conn->close();
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Query error: " . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}

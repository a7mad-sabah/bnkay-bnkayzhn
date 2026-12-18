<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

include __DIR__ . "/db.php";

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $conn = new mysqli($host, $user, $pass, $db);
    $conn->set_charset("utf8mb4");

    $zhmaray_tomar = isset($_GET['zhmaray_tomar']) ? trim((string)$_GET['zhmaray_tomar']) : '';

    // لیستی تەیبڵەکان (لەگەڵ خشتەی بەڵگەنامە file)
    $tables = ["govar", "rojname", "photos", "nama", "file"];
    $result_data = [];

    foreach ($tables as $table) {
        if ($zhmaray_tomar !== '') {
            $stmt = $conn->prepare("SELECT * FROM `$table` WHERE `zhmaray_tomar` = ?");
            $stmt->bind_param("s", $zhmaray_tomar);
            $stmt->execute();
            $res = $stmt->get_result();
            $result_data[$table] = $res->fetch_all(MYSQLI_ASSOC);
            $stmt->close();
        } else {
            $res = $conn->query("SELECT * FROM `$table`");
            $result_data[$table] = $res ? $res->fetch_all(MYSQLI_ASSOC) : [];
        }
    }

    echo json_encode($result_data, JSON_UNESCAPED_UNICODE);
    $conn->close();
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "Database query failed: " . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
?>
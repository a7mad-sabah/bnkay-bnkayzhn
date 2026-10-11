



<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");
include "db.php";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}
$conn->set_charset("utf8");

// پشکنینی ئەوەی ئایا ژمارەی تۆمار دراوە یان نە
$zhmaray_tomar = isset($_GET['zhmaray_tomar']) && $_GET['zhmaray_tomar'] !== '' ? intval($_GET['zhmaray_tomar']) : null;

// لیستی تەیبڵەکان
$tables = ["govar", "rojname", "photos", "nama"];
$result_data = [];

foreach ($tables as $table) {
    if ($zhmaray_tomar !== null) {
        $stmt = $conn->prepare("SELECT * FROM $table WHERE zhmaray_tomar = ?");
        $stmt->bind_param("i", $zhmaray_tomar);
        $stmt->execute();
        $res = $stmt->get_result();
        $result_data[$table] = $res->num_rows > 0 ? $res->fetch_all(MYSQLI_ASSOC) : [];
        $stmt->close();
    } else {
        $res = $conn->query("SELECT * FROM $table");
        $result_data[$table] = $res && $res->num_rows > 0 ? $res->fetch_all(MYSQLI_ASSOC) : [];
    }
}

echo json_encode($result_data, JSON_UNESCAPED_UNICODE);
$conn->close();
?>
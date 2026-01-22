<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include "db.php";

// ... بقیمانەکانی هەمان

$field = $_GET['field'];
$value = $_GET['value'];

// list of allowed fields for security
$allowed = ['naw','jori_balga','sal','sarnuser','çapxana','ziman','bash','nuseran'];
if(!in_array($field, $allowed)){
    echo json_encode([]);
    exit;
}

$stmt = $conn->prepare("SELECT * FROM govar WHERE $field = ?");
$stmt->bind_param("s", $value);
$stmt->execute();
$result = $stmt->get_result();

$data = [];
while($row = $result->fetch_assoc()){
    $data[] = $row;
}

echo json_encode($data);
?>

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

$data = json_decode(file_get_contents("php://input"), true);

$table = isset($data['table']) ? $data['table'] : null;
$id = isset($data['id']) ? intval($data['id']) : null;
$fields = isset($data['fields']) ? $data['fields'] : [];

if (!$table || !$id || empty($fields)) {
    die(json_encode(["error" => "Required fields are missing"]));
}

// داینامیک نوێکردنەوە
$set = [];
$types = '';
$values = [];
foreach ($fields as $key => $value) {
    $set[] = "$key=?";
    $types .= 's';
    $values[] = $value;
}
$values[] = $id;
$types .= 'i';

$sql = "UPDATE $table SET " . implode(", ", $set) . " WHERE id=?";
$stmt = $conn->prepare($sql);
if (!$stmt) {
    die(json_encode(["error" => "Prepare failed: " . $conn->error]));
}

$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Data updated successfully"]);
} else {
    echo json_encode(["error" => "Execute failed: " . $stmt->error]);
}

$stmt->close();
$conn->close();
?>

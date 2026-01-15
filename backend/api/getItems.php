<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *"); // بۆ کراس اوریجین، دەتوانرێت domain تاقیب بکەیت
header("Access-Control-Allow-Methods: GET");

// 🔹 Database connection
$host = "localhost";
$user = "root"; // یان username ی داتابەیسەکەت
$password = ""; // password
$dbname = "library_db"; // ناوی داتابەیس

$conn = new mysqli($host, $user, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode([
        "status" => "error",
        "message" => "Connection failed: " . $conn->connect_error
    ]);
    exit;
}

// 🔹 Parameters
$search = isset($_GET['search']) ? $_GET['search'] : "";
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$itemsPerPage = isset($_GET['itemsPerPage']) ? (int)$_GET['itemsPerPage'] : 10;
$types = isset($_GET['types']) ? explode(",", $_GET['types']) : [];
$categories = isset($_GET['categories']) ? explode(",", $_GET['categories']) : [];

// 🔹 Build SQL query
$where = [];
$params = [];
$typesPlaceholder = "";
$categoriesPlaceholder = "";

// Search
if (!empty($search)) {
    $where[] = "(name LIKE ? OR phone LIKE ? OR email LIKE ?)";
    $likeSearch = "%$search%";
    $params[] = $likeSearch;
    $params[] = $likeSearch;
    $params[] = $likeSearch;
}

// Types filter
if (!empty($types)) {
    $typesPlaceholder = implode(',', array_fill(0, count($types), '?'));
    $where[] = "type IN ($typesPlaceholder)";
    foreach ($types as $t) $params[] = $t;
}

// Categories filter
if (!empty($categories)) {
    $categoriesPlaceholder = implode(',', array_fill(0, count($categories), '?'));
    $where[] = "typessub IN ($categoriesPlaceholder)";
    foreach ($categories as $c) $params[] = $c;
}

$whereSql = "";
if (!empty($where)) {
    $whereSql = "WHERE " . implode(" AND ", $where);
}

// 🔹 Pagination
$offset = ($page - 1) * $itemsPerPage;

// 🔹 Prepare statement
$sql = "SELECT * FROM your_table $whereSql LIMIT ?, ?";
$stmt = $conn->prepare($sql);

// Bind params dynamically
$types = "";
$bindTypes = "";
if (!empty($params)) {
    $bindTypes = str_repeat("s", count($params));
}
$bindTypes .= "ii"; // for LIMIT ?, ?

$params[] = $offset;
$params[] = $itemsPerPage;

$stmt->bind_param($bindTypes, ...$params);
$stmt->execute();
$result = $stmt->get_result();
$items = $result->fetch_all(MYSQLI_ASSOC);

// 🔹 Get total count for pagination
$countSql = "SELECT COUNT(*) as total FROM your_table $whereSql";
$countStmt = $conn->prepare($countSql);
if (!empty($params)) {
    // Remove last two params (LIMIT)
    $countParams = array_slice($params, 0, -2);
    if (!empty($countParams)) {
        $countBindTypes = str_repeat("s", count($countParams));
        $countStmt->bind_param($countBindTypes, ...$countParams);
    }
}
$countStmt->execute();
$countResult = $countStmt->get_result();
$totalRows = $countResult->fetch_assoc()['total'];
$totalPages = ceil($totalRows / $itemsPerPage);

// 🔹 Return JSON
echo json_encode([
    "status" => "success",
    "items" => $items,
    "totalPages" => $totalPages
]);
$conn->close();
?>

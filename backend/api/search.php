<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

include __DIR__ . "/db.php";

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  exit(0);
}

/* =========================
   Inputs
========================= */
$q = trim($_GET['q'] ?? '');
$type = $_GET['type'] ?? null;

if ($q === '') {
  echo json_encode([]);
  exit;
}

$like = "%$q%";
$data = [];

/* =========================
   Allowed tables (SECURITY)
========================= */
$allowedTables = [
  "govar"     => ["table" => "govar", "fields" => ["id","naw","sarnuser","tagekan"]],
  "rojname"   => ["table" => "rojname", "fields" => ["id","naw","sarnuser","tagekan"]],
  "keteb"     => ["table" => "keteb", "fields" => ["id","naw","sarnuser","tagekan"]],
  "dastnows"  => ["table" => "dastnows", "fields" => ["id","naw","sarnuser","tagekan"]],
  "deng"      => ["table" => "deng", "fields" => ["id","naw","sarnuser","tagekan"]],
  "photos"    => ["table" => "photos", "fields" => ["id","name","sal","tagekan"]], // وێنە
  "video"     => ["table" => "video", "fields" => ["id","naw","sarnuser","tagekan"]],
  "file"      => ["table" => "file", "fields" => ["id","naw","sarnuser","tagekan"]],
  "paragraph" => ["table" => "paragraph", "fields" => ["id","naw","sarnuser","tagekan"]],
  "nama"      => ["table" => "nama", "fields" => ["id","nusari_nama","sal","ziman","tagekan"]], // نامە
];

/* =========================
   Base query builder
========================= */
function searchTable($conn, $tableInfo, $typeName, $like, $q) {
    $fields = $tableInfo['fields'];
    $fieldsStr = implode(",", $fields);
    
    $sql = "SELECT $fieldsStr, ? AS type FROM {$tableInfo['table']} WHERE 1=0";

    // بۆ هەر فیلدی تێگەیشتن لە LIKE
    foreach ($fields as $field) {
        if ($field !== 'id' && $field !== 'type') {
            $sql .= " OR $field LIKE ?";
        }
    }

    // بۆ tagekan ئەگەر هەیە
    if (in_array('tagekan', $fields)) {
        $sql .= " OR (tagekan IS NOT NULL AND FIND_IN_SET(?, tagekan))";
    }

    $stmt = $conn->prepare($sql);
    if (!$stmt) {
        return ["error" => $conn->error];
    }

    // bind_param بۆ هەموو فیلدەکانی LIKE
    $types = str_repeat("s", count($fields));
    $params = array_fill(0, count($fields), $like);
    
    // دواتر برای type و tagekan
    $params[0] = $typeName; // type
    if (in_array('tagekan', $fields)) {
        $params[] = $q;
        $types .= "s";
    }

    $stmt->bind_param($types, ...$params);
    $stmt->execute();
    $result = $stmt->get_result();

    $rows = [];
    while ($row = $result->fetch_assoc()) {
        $rows[] = $row;
    }

    return $rows;
}

/* =========================
   If type selected
========================= */
if ($type && isset($allowedTables[$type])) {
    $rows = searchTable($conn, $allowedTables[$type], $type, $like, $q);
    if (isset($rows["error"])) {
        echo json_encode($rows);
        exit;
    }
    $data = $rows;
}
/* =========================
   Search all tables
========================= */
else {
    foreach ($allowedTables as $typeName => $tableInfo) {
        $rows = searchTable($conn, $tableInfo, $typeName, $like, $q);
        if (!isset($rows["error"])) {
            $data = array_merge($data, $rows);
        }
    }
}

/* =========================
   Output
========================= */
echo json_encode($data, JSON_UNESCAPED_UNICODE);

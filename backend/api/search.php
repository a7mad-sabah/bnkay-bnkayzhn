<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

include __DIR__ . "/db.php";
$conn->set_charset("utf8mb4");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  exit(0);
}

/* =========================
   Inputs
========================= */
$q = trim($_GET['q'] ?? '');
$type = trim($_GET['type'] ?? '');
$farmanga = trim($_GET['farmanga'] ?? '');
$shwen = trim($_GET['shwen'] ?? '');

$hasFileFilter = ($type === 'file' && ($farmanga !== '' || $shwen !== ''));

if ($q === '' && !$hasFileFilter) {
  echo json_encode([], JSON_UNESCAPED_UNICODE);
  exit;
}

$like = "%$q%";
$data = [];

/* =========================
   Allowed tables (SECURITY)
========================= */
$allowedTables = [
  "govar"     => ["table" => "govar", "fields" => ["id","naw","zmara"]],
  "rojname"   => ["table" => "rojname", "fields" => ["id","naw","sarnuser"]],
  "keteb"     => ["table" => "keteb", "fields" => ["id","naw","sarnuser"]],
  "dastnows"  => ["table" => "dastnows", "fields" => ["id","naw","sarnuser"]],
  "deng"      => ["table" => "deng", "fields" => ["id","naw","sarnuser"]],
  "photos"    => ["table" => "photos", "fields" => ["id","name","sal"]], // وێنە
  "video"     => ["table" => "video", "fields" => ["id","naw","sarnuser"]],
  "file"      => [
    "table" => "file",
    "fields" => [
      "id",
      "farmanga",
      "zhmaray_farmanga",
      "zhmaray_polenkrdn",
      "shwen",
      "klili_shwen",
      "znciray_gshti",
      "nawnishani_balganama",
      "babatakan",
      "puxta",
      "rekxar"
    ]
  ],
  "paragraph" => ["table" => "paragraph", "fields" => ["id","naw","sarnuser"]],
  "nama"      => ["table" => "nama", "fields" => ["id","nusari_nama","bo_kenardrawa"]], // نامە
];

/* =========================
   Base query builder
========================= */
function searchTable($conn, $tableInfo, $typeName, $like, $q, $farmanga = '', $shwen = '') {
    $fields = $tableInfo['fields'];
    $fieldsStr = implode(", ", array_map(fn($f) => "`$f`", $fields));

    $sql = "SELECT $fieldsStr, ? AS `type` FROM `{$tableInfo['table']}` WHERE 1=1";
    $types = "s";
    $params = [$typeName];

    // فلتەرکردنی تایبەت بە تەیبڵی file (فەرمانگە و شار)
    if ($typeName === 'file') {
        if ($farmanga !== '') {
            $sql .= " AND TRIM(`farmanga`) = ?";
            $types .= "s";
            $params[] = $farmanga;
        }
        if ($shwen !== '') {
            $sql .= " AND TRIM(`shwen`) = ?";
            $types .= "s";
            $params[] = $shwen;
        }
    }

    // گەڕان بەپێی وشەی سێرچ ($q) ئەگەر هەبێت
    if ($q !== '') {
        $likeParts = [];
        foreach ($fields as $field) {
            if ($field !== 'id' && $field !== 'type') {
                $likeParts[] = "`$field` LIKE ?";
                $types .= "s";
                $params[] = $like;
            }
        }

        if (in_array('tagekan', $fields)) {
            $likeParts[] = "(`tagekan` IS NOT NULL AND FIND_IN_SET(?, `tagekan`))";
            $types .= "s";
            $params[] = $q;
        }

        if (in_array('babatakan', $fields)) {
            $likeParts[] = "(`babatakan` IS NOT NULL AND FIND_IN_SET(?, `babatakan`))";
            $types .= "s";
            $params[] = $q;
        }

        if (!empty($likeParts)) {
            $sql .= " AND (" . implode(" OR ", $likeParts) . ")";
        }
    }

    if ($typeName === 'file') {
        $sql .= " ORDER BY `id` DESC";
    }

    $stmt = $conn->prepare($sql);
    if (!$stmt) {
        return ["error" => $conn->error];
    }

    $stmt->bind_param($types, ...$params);
    $stmt->execute();
    $result = $stmt->get_result();

    $rows = [];
    while ($row = $result->fetch_assoc()) {
        $rows[] = $row;
    }

    $stmt->close();
    return $rows;
}

/* =========================
   If type selected
========================= */
if ($type !== '' && isset($allowedTables[$type])) {
    $rows = searchTable($conn, $allowedTables[$type], $type, $like, $q, $farmanga, $shwen);
    if (isset($rows["error"])) {
        echo json_encode($rows, JSON_UNESCAPED_UNICODE);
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
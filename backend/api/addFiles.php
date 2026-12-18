
<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

include "db.php";
require_once "storage_config.php";
$conn->set_charset("utf8mb4");

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "DB error"]);
    exit;
}

function generateUniqueTomarNumber($conn, $min = 100000, $max = 999999) {
    $maxAttempts = 30;
    for ($i = 0; $i < $maxAttempts; $i++) {
        $candidate = (string)random_int($min, $max);
        $chk = $conn->prepare("SELECT 1 FROM `file` WHERE `zhmaray_tomar` = ? LIMIT 1");
        if (!$chk) {
            return $candidate;
        }
        $chk->bind_param("s", $candidate);
        $chk->execute();
        $chk->store_result();
        $exists = $chk->num_rows > 0;
        $chk->close();

        if (!$exists) {
            return $candidate;
        }
    }
    return (string)(random_int($min, $max) . random_int(10, 99));
}

$farmanga = trim($_POST['farmanga'] ?? "");
$zhmaray_farmanga = trim($_POST['zhmaray_farmanga'] ?? "");
$zhmaray_polenkrdn = trim($_POST['zhmaray_polenkrdn'] ?? "");
$shwen = trim($_POST['shwen'] ?? "");
$klili_shwen = trim($_POST['klili_shwen'] ?? "");

$znciray_gshti = $klili_shwen . $zhmaray_farmanga . "-" . $zhmaray_polenkrdn;

$nawnishani_balganama = trim($_POST['nawnishani_balganama'] ?? "");
$zhmaray_para = trim($_POST['zhmaray_para'] ?? "");
$tebini = trim($_POST['tebini'] ?? "");

$rozhi_krdnawa = !empty($_POST['rozhi_krdnawa']) ? $_POST['rozhi_krdnawa'] : null;
$rozhi_daxstn = !empty($_POST['rozhi_daxstn']) ? $_POST['rozhi_daxstn'] : null;
$rozh = !empty($_POST['rozh']) ? $_POST['rozh'] : date("Y-m-d");

$raw_babatakan = $_POST['babatakan'] ?? "";
$babatakan_parts = preg_split('/[،,]+/u', $raw_babatakan);
$cleaned_babatakan = [];
foreach ($babatakan_parts as $item) {
    $clean = trim(str_replace('#', '', $item));
    if ($clean !== "") {
        $cleaned_babatakan[] = $clean;
    }
}
$babatakan = implode("، ", $cleaned_babatakan);

$puxta = trim($_POST['puxta'] ?? "");
$rekxar = trim($_POST['rekxar'] ?? "");

/* بارکردنی وێنەکانی بەڵگەنامە */
$balganama_arr = [];
$dir = getArchiveUploadDir("file");

$allowed_ext = ["jpg", "jpeg", "png", "webp", "gif"];

if (!empty($_FILES['balganama']['name'][0])) {
    foreach ($_FILES['balganama']['name'] as $i => $origName) {
        if ($_FILES['balganama']['error'][$i] === 0) {
            $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
            if (in_array($ext, $allowed_ext, true)) {
                $newName = uniqid("balg_", true) . "." . $ext;
                if (move_uploaded_file($_FILES['balganama']['tmp_name'][$i], $dir . $newName)) {
                    $balganama_arr[] = $newName;
                }
            }
        }
    }
}

$balganama = json_encode($balganama_arr, JSON_UNESCAPED_UNICODE);
$zhmaray_tomar = generateUniqueTomarNumber($conn);

$stmt = $conn->prepare("
    INSERT INTO `file` (
        `farmanga`,
        `zhmaray_farmanga`,
        `zhmaray_polenkrdn`,
        `shwen`,
        `klili_shwen`,
        `znciray_gshti`,
        `nawnishani_balganama`,
        `zhmaray_para`,
        `tebini`,
        `rozhi_krdnawa`,
        `rozhi_daxstn`,
        `babatakan`,
        `puxta`,
        `rekxar`,
        `rozh`,
        `balganama`,
        `zhmaray_tomar`
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
");

if (!$stmt) {
    echo json_encode(["status" => "error", "message" => "SQL Prepare Error: " . $conn->error]);
    exit;
}

$stmt->bind_param(
    "sssssssssssssssss",
    $farmanga,
    $zhmaray_farmanga,
    $zhmaray_polenkrdn,
    $shwen,
    $klili_shwen,
    $znciray_gshti,
    $nawnishani_balganama,
    $zhmaray_para,
    $tebini,
    $rozhi_krdnawa,
    $rozhi_daxstn,
    $babatakan,
    $puxta,
    $rekxar,
    $rozh,
    $balganama,
    $zhmaray_tomar
);

if ($stmt->execute()) {
    $insertedId = $conn->insert_id;
    echo json_encode([
        "status" => "success",
        "data" => [
            "id" => $insertedId,
            "zhmaray_tomar" => $zhmaray_tomar,
            "znciray_gshti" => $znciray_gshti,
            "balganama" => $balganama_arr
        ]
    ]);
} else {
    echo json_encode(["status" => "error", "message" => "Execute Error: " . $stmt->error]);
}

$stmt->close();
$conn->close();

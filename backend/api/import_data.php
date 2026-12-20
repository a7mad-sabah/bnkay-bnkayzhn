<?php
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Method not allowed"]);
    exit;
}

if (!isset($_FILES["backup"]) || $_FILES["backup"]["error"] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "فایل نەگەیشتووە یان هەڵەی تێدایە."]);
    exit;
}

$allowedTables = ["govar", "rojname", "photos", "nama", "file"];
$fileTmpPath = $_FILES["backup"]["tmp_name"];
$originalName = $_FILES["backup"]["name"];
$ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));

if (!in_array($ext, ["json", "sql"], true)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "تەنها فایلی .sql یان .json ڕێگەپێدراوە."]);
    exit;
}

// زانیارییەکانی پەیوەندیکردن بە MySQL (بەپێی ژینگەی خۆت بیگۆڕە)
$host = "127.0.0.1";
$db   = "your_database_name";
$user = "root";
$pass = "";
$charset = "utf8mb4";

try {
    $dsn = "mysql:host=$host;dbname=$db;charset=$charset";
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "کێشە لە پەیوەندیکردن بە داتابەیسەوە هەیە."]);
    exit;
}

$content = file_get_contents($fileTmpPath);
if ($content === false || trim($content) === "") {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "فایلەکە بەتاڵە."]);
    exit;
}

try {
    if ($ext === "json") {
        $payload = json_decode($content, true);
        if (!is_array($payload)) {
            throw new RuntimeException("JSONـەکە دروست نییە.");
        }

        // پشتگیری هەردوو شێوازی { "govar": [...] } و { "files": [...] }
        if (!isset($payload["file"]) && isset($payload["files"]) && is_array($payload["files"])) {
            $payload["file"] = $payload["files"];
        }

        $pdo->beginTransaction();
        $insertedCount = 0;

        foreach ($allowedTables as $table) {
            if (empty($payload[$table]) || !is_array($payload[$table])) {
                continue;
            }

            foreach ($payload[$table] as $row) {
                if (!is_array($row) || empty($row)) {
                    continue;
                }

                // لابردنی خانە نەخوازراوەکان ئەگەر لە exportـدا مابن
                unset($row["media_urls"], $row["files_urls"]);
                if (empty($row)) {
                    continue;
                }

                $columns = array_keys($row);
                $quotedCols = array_map(fn($c) => "`" . preg_replace("/[^a-zA-Z0-9_çÇ]/u", "", $c) . "`", $columns);
                $placeholders = array_fill(0, count($columns), "?");

                $sql = sprintf(
                    "INSERT INTO `%s` (%s) VALUES (%s)",
                    $table,
                    implode(", ", $quotedCols),
                    implode(", ", $placeholders)
                );

                $stmt = $pdo->prepare($sql);
                $stmt->execute(array_values($row));
                $insertedCount++;
            }
        }

        $pdo->commit();
        echo json_encode([
            "success" => true,
            "message" => "✅ باکەپی JSON بە سەرکەوتوویی دانرا ($insertedCount تۆمار)."
        ]);
        exit;
    }

    // حاڵەتی .sql
    // لابردنی کۆمێنتەکانی -- و /* */ بە شێوەی سەرەتایی
    $cleanSql = preg_replace("/\/\*.*?\*\//s", "", $content);
    $lines = preg_split("/\R/", $cleanSql);
    $filteredLines = array_filter($lines, fn($line) => !preg_match("/^\s*--/", $line));
    $cleanSql = implode("\n", $filteredLines);

    $statements = array_filter(array_map("trim", explode(";", $cleanSql)));
    $pdo->beginTransaction();
    $executed = 0;

    foreach ($statements as $stmtSql) {
        // تەنها INSERT ڕێگەپێدراوە بۆ پاراستنی داتابەیس لە DROP/ALTER/DELETE
        if (!preg_match("/^INSERT\s+(IGNORE\s+)?INTO\s+`?([a-zA-Z0-9_]+)`?/i", $stmtSql, $m)) {
            continue;
        }
        $targetTable = strtolower($m[2]);
        if (!in_array($targetTable, $allowedTables, true)) {
            continue;
        }

        $pdo->exec($stmtSql);
        $executed++;
    }

    $pdo->commit();
    echo json_encode([
        "success" => true,
        "message" => "✅ باکەپی SQL بە سەرکەوتوویی دانرا ($executed فەرمان)."
    ]);
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "⚠ هەڵە لە دانانی باکەپ: " . $e->getMessage()
    ]);
}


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
require_once __DIR__ . "/storage_config.php";

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

function resolveDeleteFolder(string $table, string $column = ""): string {
    $t = strtolower(trim($table));
    $c = strtolower(trim($column));

    if ($c === "balganama" || $t === "file" || $t === "files" || $c === "file_path") {
        return "file";
    }
    if ($t === "videos") return "video";
    if ($t === "paragraphs") return "paragraph";
    if ($t === "manuscripts") return "dastnows";
    if ($t === "audios") return "deng";
    if ($t === "books") return "keteb";

    return $t !== "" ? $t : "file";
}

function deleteFilesFromDisk($rawValue, string $folderName): void {
    if (empty($rawValue)) {
        return;
    }

    if (is_array($rawValue)) {
        $items = $rawValue;
    } else {
        $trimmed = trim((string)$rawValue);
        if ($trimmed === "" || $trimmed === "[]" || strtolower($trimmed) === "null") {
            return;
        }
        $decoded = json_decode($trimmed, true);
        if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
            $items = $decoded;
        } else {
            $items = preg_split('/[،,]+/u', $trimmed);
        }
    }

    if (!is_array($items) || empty($items)) {
        return;
    }

    $storageRoot = realpath(ARCHIVE_STORAGE_ROOT);
    $rootPrefix = $storageRoot ? rtrim($storageRoot, "\\/") . DIRECTORY_SEPARATOR : '';
    $sectionDir = rtrim(getArchiveUploadDir($folderName), "/\\");

    foreach ($items as $item) {
        if (is_array($item)) {
            $name = (string)($item['name'] ?? $item['url'] ?? $item['path'] ?? '');
        } else {
            $name = (string)$item;
        }

        $name = trim($name);
        if ($name === "" || strtolower($name) === "null") {
            continue;
        }

        $pathPart = parse_url($name, PHP_URL_PATH) ?: $name;
        $rel = str_replace("\\", "/", $pathPart);
        $rel = preg_replace('#^(/+|\.\./)+#', '', $rel);
        $rel = preg_replace('#^(api/)?uploads/#i', '', $rel);
        if (stripos($rel, $folderName . "/") === 0) {
            $rel = substr($rel, strlen($folderName) + 1);
        }

        if ($rel !== "" && $rel !== "." && $rel !== "..") {
            $candidate = $sectionDir . DIRECTORY_SEPARATOR . str_replace("/", DIRECTORY_SEPARATOR, $rel);
            $realFile = realpath($candidate);
            if ($realFile && $rootPrefix !== '' && strpos($realFile, $rootPrefix) === 0 && is_file($realFile)) {
                @unlink($realFile);
            }
        }
    }
}

try {
    $conn = new mysqli($host, $user, $pass, $db);
    $conn->set_charset("utf8mb4");

    $allowed_tables = ["govar", "rojname", "photos", "nama", "file"];

    $rawInput = file_get_contents("php://input");
    $data = json_decode($rawInput, true);
    if (!is_array($data) || empty($data)) {
        $data = $_POST;
    }

    $table = isset($data['table']) ? trim((string)$data['table']) : null;
    $id = isset($data['id']) ? intval($data['id']) : 0;

    if (!$table || $id <= 0 || !in_array($table, $allowed_tables, true)) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "error" => "Required fields are missing or invalid table"
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $sel = $conn->prepare("SELECT * FROM `$table` WHERE `id` = ? LIMIT 1");
    $sel->bind_param("i", $id);
    $sel->execute();
    $res = $sel->get_result();

    if ($row = $res->fetch_assoc()) {
        foreach (["balganama", "files", "file_path"] as $col) {
            if (isset($row[$col])) {
                $targetFolder = resolveDeleteFolder($table, $col);
                deleteFilesFromDisk($row[$col], $targetFolder);
            }
        }
    }
    $sel->close();

    $stmt = $conn->prepare("DELETE FROM `$table` WHERE `id` = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $stmt->close();

    $conn->close();

    echo json_encode([
        "success" => true,
        "message" => "Record deleted successfully"
    ], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "error" => "Delete operation failed: " . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
?>

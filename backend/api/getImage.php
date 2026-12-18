<?php
require_once __DIR__ . "/storage_config.php";

$file = isset($_GET['file']) ? trim((string)$_GET['file']) : '';
if ($file === '') {
    http_response_code(400);
    exit;
}

$storageRoot = realpath(ARCHIVE_STORAGE_ROOT);
$normalized = str_replace("\\", "/", $file);
$cleanRel = preg_replace('#^(/+|\.\./)+#', '', $normalized);
$cleanRel = preg_replace('#^(api/)?uploads/#i', '', $cleanRel);

$fullPath = $storageRoot ? realpath($storageRoot . DIRECTORY_SEPARATOR . $cleanRel) : false;
$rootPrefix = $storageRoot ? rtrim($storageRoot, "\\/") . DIRECTORY_SEPARATOR : '';

if (
    !$storageRoot ||
    !$fullPath ||
    $rootPrefix === '' ||
    strpos($fullPath, $rootPrefix) !== 0 ||
    !is_file($fullPath)
) {
    http_response_code(404);
    exit;
}

$mime = mime_content_type($fullPath) ?: "application/octet-stream";
header("Content-Type: " . $mime);
header("Content-Length: " . filesize($fullPath));
header("X-Content-Type-Options: nosniff");
header("Cache-Control: public, max-age=86400");

readfile($fullPath);
exit;
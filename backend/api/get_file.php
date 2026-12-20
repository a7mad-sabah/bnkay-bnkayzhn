<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, HEAD, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . "/storage_config.php";

$rawFile = isset($_GET['file']) ? trim((string)$_GET['file']) : '';
if ($rawFile === '') {
    http_response_code(400);
    exit;
}

// تەنها ئەگەر هێشتا % هەبوو decode دەکرێت تا تووشی double-decode نەبێت
$file = (strpos($rawFile, '%') !== false) ? trim(rawurldecode($rawFile)) : $rawFile;
if ($file === '') {
    http_response_code(400);
    exit;
}

if (!defined('ARCHIVE_STORAGE_ROOT') || trim((string)ARCHIVE_STORAGE_ROOT) === '') {
    http_response_code(500);
    exit;
}

$storageRoot = realpath(ARCHIVE_STORAGE_ROOT);
if (!$storageRoot) {
    http_response_code(500);
    exit;
}

$normalized = str_replace("\\", "/", $file);
$cleanRel = preg_replace('#^(/+|\.\./)+#', '', $normalized);
$cleanRel = preg_replace('#^(api/)?uploads/#i', '', $cleanRel);

// کاندیدەکانی ڕێڕەو بۆ گونجان لەگەڵ پێشگرە کۆنەکان
$candidates = [$cleanRel];
$mappedRel = preg_replace('#^(files|balganama)/#i', 'file/', $cleanRel);
if ($mappedRel !== $cleanRel) {
    $candidates[] = $mappedRel;
}

$rootPrefix = rtrim($storageRoot, "\\/") . DIRECTORY_SEPARATOR;
$fullPath = false;

foreach ($candidates as $relCandidate) {
    $relCandidate = trim($relCandidate, "/");
    if ($relCandidate === '' || $relCandidate === '.' || $relCandidate === '..') {
        continue;
    }

    $candidatePath = $storageRoot . DIRECTORY_SEPARATOR . str_replace("/", DIRECTORY_SEPARATOR, $relCandidate);
    $resolved = realpath($candidatePath);

    if ($resolved && strpos($resolved, $rootPrefix) === 0 && is_file($resolved)) {
        $fullPath = $resolved;
        break;
    }
}

if (!$fullPath) {
    http_response_code(404);
    exit;
}

$ext = strtolower(pathinfo($fullPath, PATHINFO_EXTENSION));
$mimeMap = [
    "jpg"  => "image/jpeg",
    "jpeg" => "image/jpeg",
    "png"  => "image/png",
    "webp" => "image/webp",
    "gif"  => "image/gif",
    "bmp"  => "image/bmp",
    "svg"  => "image/svg+xml",
    "pdf"  => "application/pdf",
    "mp4"  => "video/mp4",
    "mp3"  => "audio/mpeg",
];

$mime = $mimeMap[$ext] ?? (mime_content_type($fullPath) ?: "application/octet-stream");
$size = filesize($fullPath);
$safeName = basename($fullPath);

header("Content-Type: " . $mime);
header("Content-Length: " . $size);
header("X-Content-Type-Options: nosniff");
header("Cache-Control: public, max-age=86400");

if ($mime === "application/pdf" || !str_starts_with($mime, "image/")) {
    header('Content-Disposition: inline; filename="' . rawurlencode($safeName) . '"');
}

if ($_SERVER['REQUEST_METHOD'] === 'HEAD') {
    exit;
}

readfile($fullPath);
exit;
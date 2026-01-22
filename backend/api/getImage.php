<?php
$file = $_GET['file'] ?? '';

$basePath = __DIR__ . '/../uploads/'; // شوێنی ڕاستی فایلەکان
$fullPath = realpath($basePath . $file);

if (!$file || !$fullPath || !file_exists($fullPath)) {
    http_response_code(404);
    exit;
}

$mime = mime_content_type($fullPath);
header("Content-Type: $mime");
header("Content-Length: " . filesize($fullPath));

readfile($fullPath);
exit;

<?php
// ڕێگای سەرەکی هەڵگرتنی فایلەکان لە درایڤی D
define("ARCHIVE_STORAGE_ROOT", "D:/uploads");

function sanitizeArchiveFolderName(string $value, string $fallback = "unsorted"): string {
    $clean = trim($value);
    $clean = preg_replace('/[\\\\\/:*?"<>|]+/u', '-', $clean);
    $clean = preg_replace('/\s+/u', '_', $clean);
    $clean = trim($clean, " .");
    return $clean !== '' ? $clean : $fallback;
}

function getArchiveUploadDir(string $subFolder, string $recordFolder = ""): string {
    $cleanSub = trim(str_replace(["..", "\\", "/"], ["", "/", "/"], $subFolder), "/");
    $baseDir = rtrim(ARCHIVE_STORAGE_ROOT, "/\\") . "/" . $cleanSub;

    if ($recordFolder !== "") {
        $safeRecord = sanitizeArchiveFolderName($recordFolder, "");
        if ($safeRecord !== "") {
            $baseDir .= "/" . $safeRecord;
        }
    }

    $dir = $baseDir . "/";
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }
    return $dir;
}
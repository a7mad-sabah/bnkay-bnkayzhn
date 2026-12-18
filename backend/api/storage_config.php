<?php
// ڕێگای سەرەکی هەڵگرتنی فایلەکان لە درایڤی D
define("ARCHIVE_STORAGE_ROOT", "D:/uploads");

function getArchiveUploadDir(string $subFolder): string {
    $cleanSub = trim(str_replace(["..", "\\", "/"], ["", "/", "/"], $subFolder), "/");
    $dir = rtrim(ARCHIVE_STORAGE_ROOT, "/\\") . "/" . $cleanSub . "/";
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }
    return $dir;
}
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// زانیاری بەستنەوە بە داتابەیس
$host = 'localhost';
$username = 'root';
$password = ''; // ئەگەر پاسوۆردت هەبوو لێرە دایبنێ
$dbname = 'library_db'; // ناوی ڕاستەقینەی داتابەیسەکەت لێرە بنووسە

// فۆڵدەری باکەپ لە درایڤی D
$backupDir = 'D:/backups/';
if (!is_dir($backupDir)) {
    if (!mkdir($backupDir, 0777, true) && !is_dir($backupDir)) {
        echo json_encode([
            "status" => "error",
            "message" => "نەتوانرا فۆڵدەری D:/backups/ دروست بکرێت."
        ]);
        exit;
    }
}

$date = date('Y-m-d_H-i-s');
$sqlFile = $backupDir . 'db_backup_' . $date . '.sql';

// گەڕان بەدوای mysqldump.exe لە Laragon یان XAMPP
$candidatePaths = [
    'C:/xampp/mysql/bin/mysqldump.exe',
    'D:/laragon/bin/mysql/mysql-8.0.30-winx64/bin/mysqldump.exe',
    'C:/laragon/bin/mysql/mysql-8.0.30-winx64/bin/mysqldump.exe',
];

foreach (glob('D:/laragon/bin/mysql/*/bin/mysqldump.exe') ?: [] as $p) {
    $candidatePaths[] = $p;
}
foreach (glob('C:/laragon/bin/mysql/*/bin/mysqldump.exe') ?: [] as $p) {
    $candidatePaths[] = $p;
}

$mysqldumpPath = null;
foreach ($candidatePaths as $path) {
    if (file_exists($path)) {
        $mysqldumpPath = $path;
        break;
    }
}

if (!$mysqldumpPath) {
    echo json_encode([
        "status" => "error",
        "message" => "mysqldump.exe نەدۆزرایەوە؛ ڕێڕەوەکەی بپشکنە."
    ]);
    exit;
}

$command = "\"$mysqldumpPath\" --user=" . escapeshellarg($username)
    . ($password !== '' ? " --password=" . escapeshellarg($password) : "")
    . " --host=" . escapeshellarg($host)
    . " --default-character-set=utf8mb4"
    . " " . escapeshellarg($dbname)
    . " > " . escapeshellarg($sqlFile);

$outputCode = 1;
system($command, $outputCode);

if ($outputCode === 0 && file_exists($sqlFile) && filesize($sqlFile) > 0) {
    echo json_encode([
        "status" => "success",
        "message" => "Backup saved to D:/backups/db_backup_$date.sql"
    ]);
} else {
    if (file_exists($sqlFile) && filesize($sqlFile) === 0) {
        @unlink($sqlFile);
    }
    echo json_encode([
        "status" => "error",
        "message" => "Failed to create backup in D:/backups/."
    ]);
}
?>
<?php
$host = "localhost";
$user = "root";          // یوزەرنامەی MySQL
$pass = "";              // پاسۆرد (ئەگەر هەیە)
$db   = "library_db";   // ناوی داتابەیس

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

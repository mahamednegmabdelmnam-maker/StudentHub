<?php
// MySQL database connection settings
$host = "localhost";
$user = "root";
$password = "";
$dbname = "student_management";

$conn = new mysqli($host, $user, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");
?>
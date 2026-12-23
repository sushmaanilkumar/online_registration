<?php

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "online_registration_db";
$port = 3307;

// Create database connection
$conn = new mysqli(
    $servername,
    $username,
    $password,
    $dbname,
    $port
);

// Check connection
if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}

?>
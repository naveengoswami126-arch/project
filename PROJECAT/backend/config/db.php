<?php
/**
 * Database Connection & Configuration Handler
 * E-PRADHAN SEVA Backend
 */

header('Content-Type: application/json; charset=UTF-8');

$host = '127.0.0.1';
$port = '3306';
$db   = 'epradhan_db';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;port=$port;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    // If database does not exist or connection fails, provide clean error response
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Database connection failed. Please ensure MySQL is running and database.sql is imported.',
        'details' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

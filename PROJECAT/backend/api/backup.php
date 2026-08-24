<?php
/**
 * Database Backup & Restore API
 * E-PRADHAN SEVA Backend
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/auth.php';

$action = $_GET['action'] ?? 'export_json';

if ($action === 'export_json') {
    $tables = ['users', 'disaster_reports', 'grievances', 'development_works', 'gram_sabha_meetings', 'notices', 'document_requests', 'panchayat_documents'];
    $backupData = [
        'system' => 'E-PRADHAN SEVA Digital Panchayat Portal',
        'version' => '2.0',
        'export_time' => date('Y-m-d H:i:s'),
        'tables' => []
    ];

    foreach ($tables as $table) {
        $stmt = $pdo->query("SELECT * FROM `$table`");
        $backupData['tables'][$table] = $stmt->fetchAll();
    }

    header('Content-Type: application/json');
    header('Content-Disposition: attachment; filename="epradhan_backup_' . date('Ymd_His') . '.json"');
    echo json_encode($backupData, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit;
}

if ($action === 'export_sql') {
    // Generate SQL dump
    header('Content-Type: application/octet-stream');
    header('Content-Disposition: attachment; filename="epradhan_dump_' . date('Ymd_His') . '.sql"');
    
    echo "-- E-PRADHAN SEVA SQL Backup\n-- Date: " . date('Y-m-d H:i:s') . "\n\n";
    $tables = ['users', 'disaster_reports', 'grievances', 'development_works', 'gram_sabha_meetings', 'notices', 'document_requests', 'panchayat_documents'];
    
    foreach ($tables as $table) {
        $stmt = $pdo->query("SELECT * FROM `$table`");
        $rows = $stmt->fetchAll();
        if (count($rows) > 0) {
            echo "-- Table data: $table\n";
            foreach ($rows as $row) {
                $keys = array_keys($row);
                $escapedValues = array_map(function($val) use ($pdo) {
                    return $val === null ? 'NULL' : $pdo->quote($val);
                }, array_values($row));
                echo "INSERT INTO `$table` (`" . implode('`, `', $keys) . "`) VALUES (" . implode(', ', $escapedValues) . ");\n";
            }
            echo "\n";
        }
    }
    exit;
}

sendResponse(false, null, 'Invalid backup action.', 400);

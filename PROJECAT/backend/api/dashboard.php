<?php
/**
 * Admin Dashboard Metrics & CSV Report Exporter API
 * E-PRADHAN SEVA Backend
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/auth.php';

$action = $_GET['action'] ?? 'kpis';

if ($action === 'kpis') {
    $disasterCount = $pdo->query("SELECT COUNT(*) FROM disaster_reports")->fetchColumn();
    $disasterCritical = $pdo->query("SELECT COUNT(*) FROM disaster_reports WHERE urgency = 'CRITICAL'")->fetchColumn();
    
    $pendingGrievances = $pdo->query("SELECT COUNT(*) FROM grievances WHERE status != 'Resolved'")->fetchColumn();
    $resolvedGrievances = $pdo->query("SELECT COUNT(*) FROM grievances WHERE status = 'Resolved'")->fetchColumn();
    
    $sabhaCount = $pdo->query("SELECT COUNT(*) FROM gram_sabha_meetings WHERE status = 'upcoming'")->fetchColumn();
    $docCount = $pdo->query("SELECT COUNT(*) FROM document_requests WHERE status != 'Approved & Ready'")->fetchColumn();
    
    $devWorks = $pdo->query("
        SELECT 
            COUNT(*) as total,
            SUM(CASE WHEN status = 'ongoing' THEN 1 ELSE 0 END) as ongoing,
            SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
            SUM(approved_cost) as total_approved,
            SUM(spent_cost) as total_spent
        FROM development_works
    ")->fetch();

    sendResponse(true, [
        'disasterCount' => intval($disasterCount),
        'disasterCritical' => intval($disasterCritical),
        'pendingGrievances' => intval($pendingGrievances),
        'resolvedGrievances' => intval($resolvedGrievances),
        'sabhaCount' => intval($sabhaCount),
        'docCount' => intval($docCount),
        'devOngoing' => intval($devWorks['ongoing'] ?? 0),
        'devCompleted' => intval($devWorks['completed'] ?? 0),
        'devTotalApproved' => floatval($devWorks['total_approved'] ?? 0),
        'devTotalSpent' => floatval($devWorks['total_spent'] ?? 0)
    ]);
}

if ($action === 'export_csv') {
    $reportType = $_GET['type'] ?? 'grievances'; // 'grievances', 'disasters', 'development', 'citizens'
    
    header('Content-Type: text/csv; charset=UTF-8');
    header("Content-Disposition: attachment; filename=EPradhan_{$reportType}_report_" . date('Ymd_His') . ".csv");
    
    // Add UTF-8 BOM for Excel Hindi character support
    echo "\xEF\xBB\xBF";
    $output = fopen('php://output', 'w');

    if ($reportType === 'grievances') {
        fputcsv($output, ['Ticket ID', 'Citizen Name', 'Mobile', 'Village', 'Category', 'Description', 'Current Stage', 'Status', 'Date Filed', 'Gram Sabha Notes']);
        $rows = $pdo->query("SELECT ticket_id, citizen_name, mobile, village, category_name, description, current_stage, status, created_at, gram_sabha_notes FROM grievances ORDER BY id DESC")->fetchAll();
        foreach ($rows as $row) {
            fputcsv($output, $row);
        }
    } elseif ($reportType === 'disasters') {
        fputcsv($output, ['Ticket ID', 'Citizen Name', 'Mobile', 'Village', 'Ward', 'Latitude', 'Longitude', 'Disaster Type', 'Damage Loss', 'Urgency', 'Stage', 'Status', 'Date Reported']);
        $rows = $pdo->query("SELECT ticket_id, citizen_name, mobile, village, ward_no, latitude, longitude, disaster_type_name, damage_estimate, urgency, current_stage, status, created_at FROM disaster_reports ORDER BY id DESC")->fetchAll();
        foreach ($rows as $row) {
            fputcsv($output, $row);
        }
    } elseif ($reportType === 'development') {
        fputcsv($output, ['Work Code', 'Title', 'Location', 'Category', 'Estimated (Rs)', 'Approved (Rs)', 'Spent (Rs)', 'Remaining (Rs)', 'Status', 'Contractor', 'Start Date', 'Expected Completion']);
        $rows = $pdo->query("SELECT work_code, title_en, location_en, category, estimated_cost, approved_cost, spent_cost, remaining_cost, status, contractor_agency, start_date, expected_completion_date FROM development_works ORDER BY id DESC")->fetchAll();
        foreach ($rows as $row) {
            fputcsv($output, $row);
        }
    }
    fclose($output);
    exit;
}

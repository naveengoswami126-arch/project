<?php
/**
 * Welfare Schemes Catalog & Search API
 * E-PRADHAN SEVA Backend
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/db.php';

$category = $_GET['category'] ?? null;
$search = $_GET['q'] ?? null;
$schemeId = $_GET['id'] ?? null;

if ($schemeId) {
    $stmt = $pdo->prepare("SELECT * FROM schemes WHERE id = ?");
    $stmt->execute([$schemeId]);
    $scheme = $stmt->fetch();
    if ($scheme) {
        sendResponse(true, $scheme);
    } else {
        sendResponse(false, null, 'Scheme not found.', 404);
    }
}

$query = "SELECT * FROM schemes WHERE 1=1";
$params = [];

if ($category && $category !== 'all') {
    $query .= " AND category = ?";
    $params[] = $category;
}

if ($search) {
    $query .= " AND (name_en LIKE ? OR name_hi LIKE ? OR benefit_en LIKE ? OR tags_en LIKE ?)";
    $term = "%$search%";
    $params[] = $term;
    $params[] = $term;
    $params[] = $term;
    $params[] = $term;
}

$query .= " ORDER BY id ASC";
$stmt = $pdo->prepare($query);
$stmt->execute($params);
$schemes = $stmt->fetchAll();

sendResponse(true, $schemes);

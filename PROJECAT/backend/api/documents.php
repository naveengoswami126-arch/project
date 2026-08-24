<?php
/**
 * Citizen Document Requests & Public Documents Archive API
 * E-PRADHAN SEVA Backend
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/auth.php';

$method = $_SERVER['REQUEST_METHOD'];
$type = $_GET['type'] ?? 'requests'; // 'requests' or 'repository'

if ($type === 'repository') {
    if ($method === 'GET') {
        $stmt = $pdo->query("SELECT * FROM panchayat_documents WHERE is_public = 1 ORDER BY publish_date DESC");
        sendResponse(true, $stmt->fetchAll());
    } elseif ($method === 'POST') {
        $input = getJsonInput();
        $titleEn = trim($input['titleEn'] ?? '');
        $titleHi = trim($input['titleHi'] ?? $titleEn);
        $category = trim($input['category'] ?? 'Official Circular');
        $fileName = trim($input['fileName'] ?? 'Document.pdf');
        $fileUrl = trim($input['fileUrl'] ?? 'docs/' . $fileName);
        $fileSize = trim($input['fileSize'] ?? '350 KB');

        if (!$titleEn) {
            sendResponse(false, null, 'Document title is required.', 400);
        }

        $stmt = $pdo->prepare("
            INSERT INTO panchayat_documents (title_en, title_hi, category, file_name, file_url, file_size, publish_date)
            VALUES (?, ?, ?, ?, ?, ?, NOW())
        ");
        $stmt->execute([$titleEn, $titleHi, $category, $fileName, $fileUrl, $fileSize]);

        sendResponse(true, ['id' => $pdo->lastInsertId()], 'Public document published.', 201);
    }
    exit;
}

// Default: Citizen Document Assistance Requests
switch ($method) {
    case 'GET':
        $refId = $_GET['refId'] ?? null;
        $mobile = $_GET['mobile'] ?? null;
        $userId = $_GET['userId'] ?? null;

        if ($refId) {
            $stmt = $pdo->prepare("SELECT * FROM document_requests WHERE ref_id = ?");
            $stmt->execute([$refId]);
            $item = $stmt->fetch();
            if ($item) {
                sendResponse(true, $item);
            } else {
                sendResponse(false, null, 'Request reference not found.', 404);
            }
        } elseif ($mobile) {
            $stmt = $pdo->prepare("SELECT * FROM document_requests WHERE mobile = ? ORDER BY id DESC");
            $stmt->execute([$mobile]);
            sendResponse(true, $stmt->fetchAll());
        } elseif ($userId) {
            $stmt = $pdo->prepare("SELECT * FROM document_requests WHERE user_id = ? ORDER BY id DESC");
            $stmt->execute([$userId]);
            sendResponse(true, $stmt->fetchAll());
        } else {
            $stmt = $pdo->query("SELECT * FROM document_requests ORDER BY id DESC");
            sendResponse(true, $stmt->fetchAll());
        }
        break;

    case 'POST':
        $input = getJsonInput();
        $citizenName = trim($input['citizenName'] ?? '');
        $mobile = trim($input['mobile'] ?? '');
        $aadhaarLast4 = trim($input['aadhaarLast4'] ?? '');
        $serviceType = trim($input['serviceType'] ?? 'income_cert');
        $serviceName = trim($input['serviceName'] ?? 'Income Certificate');
        $details = trim($input['details'] ?? '');

        if (!$citizenName || !$mobile) {
            sendResponse(false, null, 'Applicant name and mobile number required.', 400);
        }

        $refId = 'DOC-2026-UK-' . rand(10000, 99999);
        $user = getCurrentUser();
        $userId = $user ? $user['id'] : null;

        $stmt = $pdo->prepare("
            INSERT INTO document_requests (ref_id, user_id, citizen_name, mobile, aadhaar_last4, service_type, service_name, details, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Submitted', NOW())
        ");
        $stmt->execute([$refId, $userId, $citizenName, $mobile, $aadhaarLast4, $serviceType, $serviceName, $details]);

        sendResponse(true, [
            'refId' => $refId,
            'status' => 'Submitted',
            'message' => 'Document assistance application submitted to Gram Pradhan desk.'
        ], 'Application submitted successfully.', 201);
        break;

    case 'PUT':
        $input = getJsonInput();
        $refId = $input['refId'] ?? null;
        $status = $input['status'] ?? null;
        $trackingNotes = $input['trackingNotes'] ?? null;

        if (!$refId || !$status) {
            sendResponse(false, null, 'Reference ID and Status are required.', 400);
        }

        $stmt = $pdo->prepare("UPDATE document_requests SET status = ?, tracking_notes = ? WHERE ref_id = ?");
        $stmt->execute([$status, $trackingNotes, $refId]);

        sendResponse(true, ['refId' => $refId], 'Application status updated.');
        break;

    default:
        sendResponse(false, null, 'Method not allowed.', 405);
}

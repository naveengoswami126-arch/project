<?php
/**
 * Citizen Grievances & Redressal API
 * E-PRADHAN SEVA Backend
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $ticketId = $_GET['ticketId'] ?? null;
        $mobile = $_GET['mobile'] ?? null;
        $userId = $_GET['userId'] ?? null;

        if ($ticketId) {
            $stmt = $pdo->prepare("SELECT * FROM grievances WHERE ticket_id = ?");
            $stmt->execute([$ticketId]);
            $item = $stmt->fetch();
            if ($item) {
                sendResponse(true, $item);
            } else {
                sendResponse(false, null, 'Grievance ticket not found.', 404);
            }
        } elseif ($mobile) {
            $stmt = $pdo->prepare("SELECT * FROM grievances WHERE mobile = ? ORDER BY id DESC");
            $stmt->execute([$mobile]);
            sendResponse(true, $stmt->fetchAll());
        } elseif ($userId) {
            $stmt = $pdo->prepare("SELECT * FROM grievances WHERE user_id = ? ORDER BY id DESC");
            $stmt->execute([$userId]);
            sendResponse(true, $stmt->fetchAll());
        } else {
            $stmt = $pdo->query("SELECT * FROM grievances ORDER BY id DESC");
            sendResponse(true, $stmt->fetchAll());
        }
        break;

    case 'POST':
        $input = getJsonInput();
        $citizenName = trim($input['citizenName'] ?? '');
        $mobile = trim($input['mobile'] ?? '');
        $aadhaarLast4 = trim($input['aadhaarLast4'] ?? '');
        $village = trim($input['village'] ?? 'Kalyanpur Gram Panchayat');
        $category = trim($input['category'] ?? 'scheme_delay');
        $categoryName = trim($input['categoryName'] ?? 'Welfare Scheme Delay');
        $schemeRef = trim($input['schemeRef'] ?? '');
        $description = trim($input['description'] ?? '');

        if (!$citizenName || !$mobile || !$description) {
            sendResponse(false, null, 'Citizen Name, Mobile, and Description are required.', 400);
        }

        $ticketId = 'EPR-2026-UK-' . rand(10000, 99999);
        $user = getCurrentUser();
        $userId = $user ? $user['id'] : null;

        $stmt = $pdo->prepare("
            INSERT INTO grievances 
            (ticket_id, user_id, citizen_name, mobile, aadhaar_last4, village, category, category_name, scheme_ref, description, current_stage, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'Grievance Lodged', NOW())
        ");
        $stmt->execute([$ticketId, $userId, $citizenName, $mobile, $aadhaarLast4, $village, $category, $categoryName, $schemeRef, $description]);

        // Add notification
        $notif = $pdo->prepare("
            INSERT INTO notifications (target_role, title_en, title_hi, message_en, message_hi, type, link_target)
            VALUES ('admin', '📝 New Grievance Registered', '📝 नई जनसमस्या दर्ज हुई', ?, ?, 'grievance', '#grievance-section')
        ");
        $notif->execute(["Ticket: $ticketId filed by $citizenName", "टिकट: $ticketId - $citizenName द्वारा शिकायत दर्ज की गई।"]);

        sendResponse(true, [
            'ticketId' => $ticketId,
            'status' => 'Grievance Lodged',
            'currentStage' => 1
        ], 'Grievance registered successfully.', 201);
        break;

    case 'PUT':
        $input = getJsonInput();
        $ticketId = $input['ticketId'] ?? null;
        $currentStage = isset($input['currentStage']) ? intval($input['currentStage']) : null;
        $status = $input['status'] ?? null;
        $assignedTo = $input['assignedTo'] ?? null;
        $gramSabhaNotes = $input['gramSabhaNotes'] ?? null;
        $actionTakenNotes = $input['actionTakenNotes'] ?? null;
        $expectedResolutionDate = $input['expectedResolutionDate'] ?? null;

        if (!$ticketId) {
            sendResponse(false, null, 'Ticket ID is required for update.', 400);
        }

        $fields = [];
        $params = [];

        if ($currentStage !== null) { $fields[] = 'current_stage = ?'; $params[] = $currentStage; }
        if ($status !== null) { $fields[] = 'status = ?'; $params[] = $status; }
        if ($assignedTo !== null) { $fields[] = 'assigned_to = ?'; $params[] = $assignedTo; }
        if ($gramSabhaNotes !== null) { $fields[] = 'gram_sabha_notes = ?'; $params[] = $gramSabhaNotes; }
        if ($actionTakenNotes !== null) { $fields[] = 'action_taken_notes = ?'; $params[] = $actionTakenNotes; }
        if ($expectedResolutionDate !== null) { $fields[] = 'expected_resolution_date = ?'; $params[] = $expectedResolutionDate; }

        if (empty($fields)) {
            sendResponse(false, null, 'No fields to update.', 400);
        }

        $params[] = $ticketId;
        $stmt = $pdo->prepare("UPDATE grievances SET " . implode(', ', $fields) . " WHERE ticket_id = ?");
        $stmt->execute($params);

        sendResponse(true, ['ticketId' => $ticketId], 'Grievance status updated.');
        break;

    default:
        sendResponse(false, null, 'Method not allowed.', 405);
}

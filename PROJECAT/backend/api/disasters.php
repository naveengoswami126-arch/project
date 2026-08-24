<?php
/**
 * Natural Disaster Emergency SOS & Damage Reporting API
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
            $stmt = $pdo->prepare("SELECT * FROM disaster_reports WHERE ticket_id = ?");
            $stmt->execute([$ticketId]);
            $item = $stmt->fetch();
            if ($item) {
                sendResponse(true, $item);
            } else {
                sendResponse(false, null, 'Disaster SOS ticket not found.', 404);
            }
        } elseif ($mobile) {
            $stmt = $pdo->prepare("SELECT * FROM disaster_reports WHERE mobile = ? ORDER BY id DESC");
            $stmt->execute([$mobile]);
            sendResponse(true, $stmt->fetchAll());
        } elseif ($userId) {
            $stmt = $pdo->prepare("SELECT * FROM disaster_reports WHERE user_id = ? ORDER BY id DESC");
            $stmt->execute([$userId]);
            sendResponse(true, $stmt->fetchAll());
        } else {
            // Admin list all
            $stmt = $pdo->query("SELECT * FROM disaster_reports ORDER BY id DESC");
            sendResponse(true, $stmt->fetchAll());
        }
        break;

    case 'POST':
        $input = getJsonInput();
        $citizenName = trim($input['citizenName'] ?? '');
        $mobile = trim($input['mobile'] ?? '');
        $aadhaarLast4 = trim($input['aadhaarLast4'] ?? '');
        $village = trim($input['village'] ?? 'Kalyanpur Gram Panchayat');
        $wardNo = trim($input['wardNo'] ?? 'Ward 01');
        $latitude = isset($input['latitude']) && $input['latitude'] ? floatval($input['latitude']) : null;
        $longitude = isset($input['longitude']) && $input['longitude'] ? floatval($input['longitude']) : null;
        $geoAccuracy = trim($input['geoAccuracy'] ?? 'Simulated High Accuracy');
        $disasterType = trim($input['disasterType'] ?? 'flood_inundation');
        $disasterTypeName = trim($input['disasterTypeName'] ?? 'Severe Flood Damage');
        $damageEstimate = trim($input['damageEstimate'] ?? '₹50,000');
        $reliefNeeded = trim($input['reliefNeeded'] ?? 'Emergency Food & Tarpaulin');
        $urgency = trim($input['urgency'] ?? 'HIGH');
        $description = trim($input['description'] ?? '');
        $photoUrl = trim($input['photoUrl'] ?? 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80');
        $photoBefore = trim($input['photoBefore'] ?? $photoUrl);
        $photoAfter = trim($input['photoAfter'] ?? '');
        $photoCaption = trim($input['photoCaption'] ?? 'Live damage evidence uploaded by citizen');

        if (!$citizenName || !$mobile || !$description) {
            sendResponse(false, null, 'Citizen Name, Mobile, and Problem Description are required.', 400);
        }

        $ticketId = 'NDR-2026-UK-' . rand(10000, 99999);
        $user = getCurrentUser();
        $userId = $user ? $user['id'] : null;

        $stmt = $pdo->prepare("
            INSERT INTO disaster_reports 
            (ticket_id, user_id, citizen_name, mobile, aadhaar_last4, village, ward_no, latitude, longitude, geo_accuracy, geo_stamp_time, disaster_type, disaster_type_name, damage_estimate, relief_needed, urgency, description, photo_url, photo_before, photo_after, photo_caption, current_stage, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'Disaster SOS & Damage Photo Logged', NOW())
        ");
        $stmt->execute([$ticketId, $userId, $citizenName, $mobile, $aadhaarLast4, $village, $wardNo, $latitude, $longitude, $geoAccuracy, $disasterType, $disasterTypeName, $damageEstimate, $reliefNeeded, $urgency, $description, $photoUrl, $photoBefore, $photoAfter, $photoCaption]);

        // Create in-app notification
        $notif = $pdo->prepare("
            INSERT INTO notifications (target_role, title_en, title_hi, message_en, message_hi, type, link_target)
            VALUES ('admin', '🚨 New Disaster SOS Logged', '🚨 नया आपदा आपातकालीन SOS दर्ज', ?, ?, 'disaster', '#disaster-section')
        ");
        $notif->execute(["Ticket: $ticketId from $citizenName ($village)", "टिकट: $ticketId - $citizenName ($village) द्वारा क्षति रिपोर्ट दर्ज की गई।"]);

        sendResponse(true, [
            'ticketId' => $ticketId,
            'status' => 'Disaster SOS & Damage Photo Logged',
            'currentStage' => 1,
            'message' => 'Emergency SOS successfully registered. Rapid inspection team alerted.'
        ], 'Disaster SOS registered successfully.', 201);
        break;

    case 'PUT':
        $input = getJsonInput();
        $ticketId = $input['ticketId'] ?? null;
        $currentStage = isset($input['currentStage']) ? intval($input['currentStage']) : null;
        $status = $input['status'] ?? null;
        $pradhanReliefNotes = $input['pradhanReliefNotes'] ?? null;
        $lekhpalPanchnama = $input['lekhpalPanchnama'] ?? null;
        $sanctionedAmount = isset($input['sanctionedAmount']) ? floatval($input['sanctionedAmount']) : null;
        $disbursedAmount = isset($input['disbursedAmount']) ? floatval($input['disbursedAmount']) : null;
        $photoAfter = $input['photoAfter'] ?? null;

        if (!$ticketId) {
            sendResponse(false, null, 'Ticket ID is required for update.', 400);
        }

        $fields = [];
        $params = [];

        if ($currentStage !== null) { $fields[] = 'current_stage = ?'; $params[] = $currentStage; }
        if ($status !== null) { $fields[] = 'status = ?'; $params[] = $status; }
        if ($pradhanReliefNotes !== null) { $fields[] = 'pradhan_relief_notes = ?'; $params[] = $pradhanReliefNotes; }
        if ($lekhpalPanchnama !== null) { $fields[] = 'lekhpal_panchnama = ?'; $params[] = $lekhpalPanchnama; }
        if ($sanctionedAmount !== null) { $fields[] = 'sanctioned_amount = ?'; $params[] = $sanctionedAmount; }
        if ($disbursedAmount !== null) { $fields[] = 'disbursed_amount = ?'; $params[] = $disbursedAmount; }
        if ($photoAfter !== null) { $fields[] = 'photo_after = ?'; $params[] = $photoAfter; }

        if (empty($fields)) {
            sendResponse(false, null, 'No fields provided to update.', 400);
        }

        $params[] = $ticketId;
        $query = "UPDATE disaster_reports SET " . implode(', ', $fields) . " WHERE ticket_id = ?";
        $stmt = $pdo->prepare($query);
        $stmt->execute($params);

        sendResponse(true, ['ticketId' => $ticketId], 'Disaster SOS ticket status updated successfully.');
        break;

    default:
        sendResponse(false, null, 'Method not allowed.', 405);
}

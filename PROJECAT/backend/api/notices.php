<?php
/**
 * Notices & Emergency Broadcast API
 * E-PRADHAN SEVA Backend
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $stmt = $pdo->query("SELECT * FROM notices WHERE is_active = 1 ORDER BY is_urgent DESC, publish_date DESC");
        sendResponse(true, $stmt->fetchAll());
        break;

    case 'POST':
        $input = getJsonInput();
        $titleEn = trim($input['titleEn'] ?? '');
        $titleHi = trim($input['titleHi'] ?? $titleEn);
        $publishDate = $input['publishDate'] ?? date('Y-m-d');
        $expiryDate = $input['expiryDate'] ?? date('Y-m-d', strtotime('+30 days'));
        $timeInfo = $input['timeInfo'] ?? 'All Day';
        $venueEn = trim($input['venueEn'] ?? 'Panchayat Bhavan, Kalyanpur');
        $venueHi = trim($input['venueHi'] ?? 'पंचायत भवन, कल्याणपुर');
        $agendaEn = trim($input['agendaEn'] ?? '');
        $agendaHi = trim($input['agendaHi'] ?? $agendaEn);
        $category = $input['category'] ?? 'Notice';
        $isUrgent = isset($input['isUrgent']) && $input['isUrgent'] ? 1 : 0;

        if (!$titleEn || !$agendaEn) {
            sendResponse(false, null, 'Title and Agenda are required.', 400);
        }

        $id = 'notice-' . time();
        $stmt = $pdo->prepare("
            INSERT INTO notices (id, title_en, title_hi, publish_date, expiry_date, time_info, venue_en, venue_hi, agenda_en, agenda_hi, category, is_urgent)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$id, $titleEn, $titleHi, $publishDate, $expiryDate, $timeInfo, $venueEn, $venueHi, $agendaEn, $agendaHi, $category, $isUrgent]);

        // Trigger notification
        $pdo->prepare("
            INSERT INTO notifications (target_role, title_en, title_hi, message_en, message_hi, type, link_target)
            VALUES ('all', ?, ?, ?, ?, 'notice', '#notices-section')
        ")->execute([
            $titleEn,
            $titleHi,
            substr($agendaEn, 0, 100),
            substr($agendaHi, 0, 100)
        ]);

        sendResponse(true, ['id' => $id], 'Notice published successfully.', 201);
        break;

    case 'DELETE':
        $id = $_GET['id'] ?? '';
        if (!$id) {
            sendResponse(false, null, 'Notice ID required.', 400);
        }
        $stmt = $pdo->prepare("UPDATE notices SET is_active = 0 WHERE id = ?");
        $stmt->execute([$id]);
        sendResponse(true, null, 'Notice archived.');
        break;

    default:
        sendResponse(false, null, 'Method not allowed.', 405);
}

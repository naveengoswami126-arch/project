<?php
/**
 * Gram Sabha Meetings & Resolutions API
 * E-PRADHAN SEVA Backend
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $meetingCode = $_GET['meetingCode'] ?? null;
        if ($meetingCode) {
            $stmt = $pdo->prepare("SELECT * FROM gram_sabha_meetings WHERE meeting_code = ?");
            $stmt->execute([$meetingCode]);
            $meeting = $stmt->fetch();
            if ($meeting) {
                sendResponse(true, $meeting);
            } else {
                sendResponse(false, null, 'Meeting not found.', 404);
            }
        } else {
            $stmt = $pdo->query("SELECT * FROM gram_sabha_meetings ORDER BY meeting_date DESC");
            sendResponse(true, $stmt->fetchAll());
        }
        break;

    case 'POST':
        $input = getJsonInput();
        $titleEn = trim($input['titleEn'] ?? '');
        $titleHi = trim($input['titleHi'] ?? $titleEn);
        $meetingDate = $input['meetingDate'] ?? date('Y-m-d', strtotime('+7 days'));
        $meetingTime = $input['meetingTime'] ?? '10:30 AM';
        $venueEn = trim($input['venueEn'] ?? 'Panchayat Bhavan Hall, Kalyanpur');
        $venueHi = trim($input['venueHi'] ?? 'पंचायत भवन सभागार, कल्याणपुर');
        $agendaEn = trim($input['agendaEn'] ?? '');
        $agendaHi = trim($input['agendaHi'] ?? $agendaEn);
        $status = $input['status'] ?? 'upcoming';

        if (!$titleEn || !$agendaEn) {
            sendResponse(false, null, 'Title and Agenda are required.', 400);
        }

        $meetingCode = 'GS-2026-M-' . rand(10, 99);

        $stmt = $pdo->prepare("
            INSERT INTO gram_sabha_meetings
            (meeting_code, title_en, title_hi, meeting_date, meeting_time, venue_en, venue_hi, agenda_en, agenda_hi, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$meetingCode, $titleEn, $titleHi, $meetingDate, $meetingTime, $venueEn, $venueHi, $agendaEn, $agendaHi, $status]);

        sendResponse(true, ['meetingCode' => $meetingCode], 'Gram Sabha meeting scheduled.', 201);
        break;

    case 'PUT':
        $input = getJsonInput();
        $meetingCode = $input['meetingCode'] ?? null;
        if (!$meetingCode) {
            sendResponse(false, null, 'Meeting Code required.', 400);
        }

        $fields = [];
        $params = [];

        if (isset($input['status'])) { $fields[] = 'status = ?'; $params[] = $input['status']; }
        if (isset($input['attendanceCount'])) { $fields[] = 'attendance_count = ?'; $params[] = intval($input['attendanceCount']); }
        if (isset($input['decisionsSummaryEn'])) { $fields[] = 'decisions_summary_en = ?'; $params[] = $input['decisionsSummaryEn']; }
        if (isset($input['decisionsSummaryHi'])) { $fields[] = 'decisions_summary_hi = ?'; $params[] = $input['decisionsSummaryHi']; }
        if (isset($input['approvedProposals'])) { $fields[] = 'approved_proposals = ?'; $params[] = json_encode($input['approvedProposals']); }

        if (empty($fields)) {
            sendResponse(false, null, 'No fields to update.', 400);
        }

        $params[] = $meetingCode;
        $stmt = $pdo->prepare("UPDATE gram_sabha_meetings SET " . implode(', ', $fields) . " WHERE meeting_code = ?");
        $stmt->execute($params);

        sendResponse(true, ['meetingCode' => $meetingCode], 'Meeting details updated.');
        break;

    default:
        sendResponse(false, null, 'Method not allowed.', 405);
}

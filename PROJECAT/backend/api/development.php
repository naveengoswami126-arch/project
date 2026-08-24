<?php
/**
 * Village Development Works & Budget Transparency API
 * E-PRADHAN SEVA Backend
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../config/auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $workCode = $_GET['workCode'] ?? null;
        $status = $_GET['status'] ?? null;

        if ($workCode) {
            $stmt = $pdo->prepare("SELECT * FROM development_works WHERE work_code = ?");
            $stmt->execute([$workCode]);
            $work = $stmt->fetch();
            if ($work) {
                sendResponse(true, $work);
            } else {
                sendResponse(false, null, 'Development work not found.', 404);
            }
        } elseif ($status && in_array($status, ['planned', 'approved', 'ongoing', 'completed'])) {
            $stmt = $pdo->prepare("SELECT * FROM development_works WHERE status = ? ORDER BY id DESC");
            $stmt->execute([$status]);
            sendResponse(true, $stmt->fetchAll());
        } else {
            // Return all works along with budget aggregate totals
            $stmt = $pdo->query("SELECT * FROM development_works ORDER BY id DESC");
            $works = $stmt->fetchAll();

            $totals = $pdo->query("
                SELECT 
                    COUNT(*) as total_projects,
                    SUM(estimated_cost) as total_estimated,
                    SUM(approved_cost) as total_approved,
                    SUM(spent_cost) as total_spent,
                    SUM(remaining_cost) as total_remaining,
                    SUM(CASE WHEN status = 'ongoing' THEN 1 ELSE 0 END) as ongoing_count,
                    SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_count,
                    SUM(CASE WHEN status = 'planned' THEN 1 ELSE 0 END) as planned_count
                FROM development_works
            ")->fetch();

            sendResponse(true, [
                'works' => $works,
                'budgetSummary' => $totals
            ]);
        }
        break;

    case 'POST':
        $input = getJsonInput();
        $titleEn = trim($input['titleEn'] ?? '');
        $titleHi = trim($input['titleHi'] ?? $titleEn);
        $locationEn = trim($input['locationEn'] ?? 'Kalyanpur Gram Panchayat');
        $locationHi = trim($input['locationHi'] ?? $locationEn);
        $category = $input['category'] ?? 'road';
        $descriptionEn = trim($input['descriptionEn'] ?? '');
        $descriptionHi = trim($input['descriptionHi'] ?? $descriptionEn);
        $estimatedCost = floatval($input['estimatedCost'] ?? 0);
        $approvedCost = floatval($input['approvedCost'] ?? $estimatedCost);
        $spentCost = floatval($input['spentCost'] ?? 0);
        $remainingCost = max(0, $approvedCost - $spentCost);
        $startDate = $input['startDate'] ?? date('Y-m-d');
        $expectedCompletionDate = $input['expectedCompletionDate'] ?? date('Y-m-d', strtotime('+3 months'));
        $status = $input['status'] ?? 'ongoing';
        $contractor = trim($input['contractorAgency'] ?? 'GP Nirman Samiti');
        $fundingScheme = trim($input['fundingScheme'] ?? '15th Finance Commission');
        $photoBefore = trim($input['photoBefore'] ?? '');
        $photoProgress = trim($input['photoProgress'] ?? '');
        $photoAfter = trim($input['photoAfter'] ?? '');

        if (!$titleEn) {
            sendResponse(false, null, 'Work title is required.', 400);
        }

        $workCode = 'DEV-2026-' . strtoupper(substr($category, 0, 2)) . '-' . rand(10, 99);

        $stmt = $pdo->prepare("
            INSERT INTO development_works
            (work_code, title_en, title_hi, location_en, location_hi, category, description_en, description_hi, estimated_cost, approved_cost, spent_cost, remaining_cost, start_date, expected_completion_date, status, contractor_agency, funding_scheme, photo_before, photo_progress, photo_after)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$workCode, $titleEn, $titleHi, $locationEn, $locationHi, $category, $descriptionEn, $descriptionHi, $estimatedCost, $approvedCost, $spentCost, $remainingCost, $startDate, $expectedCompletionDate, $status, $contractor, $fundingScheme, $photoBefore, $photoProgress, $photoAfter]);

        sendResponse(true, ['workCode' => $workCode], 'Development project created successfully.', 201);
        break;

    case 'PUT':
        $input = getJsonInput();
        $workCode = $input['workCode'] ?? null;

        if (!$workCode) {
            sendResponse(false, null, 'Work Code is required.', 400);
        }

        $fields = [];
        $params = [];

        if (isset($input['status'])) { $fields[] = 'status = ?'; $params[] = $input['status']; }
        if (isset($input['spentCost'])) {
            $spent = floatval($input['spentCost']);
            $fields[] = 'spent_cost = ?'; $params[] = $spent;
            $fields[] = 'remaining_cost = GREATEST(0, approved_cost - ?)'; $params[] = $spent;
        }
        if (isset($input['photoProgress'])) { $fields[] = 'photo_progress = ?'; $params[] = $input['photoProgress']; }
        if (isset($input['photoAfter'])) { $fields[] = 'photo_after = ?'; $params[] = $input['photoAfter']; }
        if (isset($input['completionDate'])) { $fields[] = 'completion_date = ?'; $params[] = $input['completionDate']; }

        if (empty($fields)) {
            sendResponse(false, null, 'No fields to update.', 400);
        }

        $params[] = $workCode;
        $stmt = $pdo->prepare("UPDATE development_works SET " . implode(', ', $fields) . " WHERE work_code = ?");
        $stmt->execute($params);

        sendResponse(true, ['workCode' => $workCode], 'Development project updated successfully.');
        break;

    case 'DELETE':
        $workCode = $_GET['workCode'] ?? null;
        if (!$workCode) {
            sendResponse(false, null, 'Work Code required.', 400);
        }
        $stmt = $pdo->prepare("DELETE FROM development_works WHERE work_code = ?");
        $stmt->execute([$workCode]);
        sendResponse(true, null, 'Development project deleted.');
        break;

    default:
        sendResponse(false, null, 'Method not allowed.', 405);
}

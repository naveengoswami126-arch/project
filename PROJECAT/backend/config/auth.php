<?php
/**
 * Authentication & Security Helper
 * E-PRADHAN SEVA Backend
 */

if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.cookie_httponly', 1);
    ini_set('session.use_only_cookies', 1);
    session_start();
}

/**
 * Hash password securely using BCRYPT
 */
function hashPassword($plainPassword) {
    return password_hash($plainPassword, PASSWORD_BCRYPT, ['cost' => 10]);
}

/**
 * Verify password
 */
function verifyPassword($plainPassword, $hash) {
    return password_verify($plainPassword, $hash);
}

/**
 * Generate 6-digit verification OTP
 */
function generateOtpCode() {
    return str_pad(strval(rand(100000, 999999)), 6, '0', STR_PAD_LEFT);
}

/**
 * Get currently authenticated user from session or token
 */
function getCurrentUser() {
    if (isset($_SESSION['epradhan_user'])) {
        return $_SESSION['epradhan_user'];
    }
    return null;
}

/**
 * Check if current user is admin role
 */
function requireAdminRole($allowedRoles = ['pradhan', 'sachiv', 'lekhpal']) {
    $user = getCurrentUser();
    if (!$user || !in_array($user['role'], $allowedRoles)) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'error' => 'Unauthorized: Admin role access required.'
        ]);
        exit;
    }
    return $user;
}

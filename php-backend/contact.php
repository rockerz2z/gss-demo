<?php
declare(strict_types=1);

/**
 * GSS Security and Facility Management Services — PHPMailer SMTP Endpoint
 * For cPanel / Apache / PHP shared hosting ONLY.
 * (Vercel does not execute PHP — Vercel uses /api/contact.ts with nodemailer.)
 *
 * Credentials are loaded strictly from environment variables or php-backend/.env
 * NEVER hardcode SMTP passwords in this file.
 */

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/Exception.php';
require __DIR__ . '/PHPMailer/PHPMailer.php';
require __DIR__ . '/PHPMailer/SMTP.php';

header('Content-Type: application/json; charset=utf-8');

// Optional .env loader (for shared hosting without panel env vars)
$envFile = __DIR__ . '/.env';
if (is_readable($envFile)) {
    foreach (file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) {
            continue;
        }
        [$k, $v] = explode('=', $line, 2);
        $k = trim($k);
        $v = trim($v, " \t\n\r\0\x0B\"'");
        if ($k !== '' && getenv($k) === false) {
            putenv("$k=$v");
        }
    }
}

$allowedOrigins = [
    'https://www.gsssecurityindia.com',
    'https://gsssecurityindia.com',
    'https://gss-demo.vercel.app',
];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input') ?: '';
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON request body.']);
    exit;
}

// Honeypot trap
if (!empty($data['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Enquiry received.']);
    exit;
}

$fullName     = mb_substr(trim((string)($data['fullName'] ?? '')), 0, 120);
$company      = mb_substr(trim((string)($data['company'] ?? '')), 0, 150) ?: 'Not specified';
$email        = mb_substr(trim((string)($data['email'] ?? '')), 0, 160);
$phone        = mb_substr(trim((string)($data['phone'] ?? '')), 0, 40);
$propertyType = mb_substr(trim((string)($data['propertyType'] ?? '')), 0, 120);
$siteLocation = mb_substr(trim((string)($data['siteLocation'] ?? '')), 0, 200);
$message      = mb_substr(trim((string)($data['message'] ?? '')), 0, 4000);
$servicesRaw  = $data['services'] ?? [];
$servicesArr  = is_array($servicesRaw)
    ? array_slice(array_filter(array_map('trim', array_map('strval', $servicesRaw))), 0, 10)
    : [];

if ($fullName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Valid name and email are required.']);
    exit;
}
if (strlen(preg_replace('/\D/', '', $phone) ?? '') < 10) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Valid 10-digit phone number is required.']);
    exit;
}
if ($propertyType === '' || $siteLocation === '' || empty($servicesArr) || mb_strlen($message) < 10) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please complete all required fields.']);
    exit;
}

// Cloudflare Turnstile server-side verification
$turnstileSecret = trim((string)(getenv('TURNSTILE_SECRET_KEY') ?: ''));
$turnstileToken  = trim((string)($data['turnstileToken'] ?? ''));
if ($turnstileSecret === '') {
    http_response_code(503);
    echo json_encode(['ok' => false, 'error' => 'Security verification is not configured on the server.']);
    exit;
}
if ($turnstileToken === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please complete the security verification check.']);
    exit;
}

$verifyPayload = http_build_query([
    'secret'   => $turnstileSecret,
    'response' => $turnstileToken,
    'remoteip' => $_SERVER['REMOTE_ADDR'] ?? '',
]);
$verifyCtx = stream_context_create([
    'http' => [
        'method'  => 'POST',
        'header'  => "Content-Type: application/x-www-form-urlencoded\r\n",
        'content' => $verifyPayload,
        'timeout' => 10,
    ],
]);
$verifyRaw = @file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $verifyCtx);
$verifyJson = is_string($verifyRaw) ? json_decode($verifyRaw, true) : null;
if (!is_array($verifyJson) || empty($verifyJson['success'])) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Security verification failed or expired. Please try again.']);
    exit;
}

$smtpUser = trim((string)(getenv('SMTP_USER') ?: ''));
$smtpPass = preg_replace('/\s+/', '', (string)(getenv('SMTP_PASS') ?: '')) ?? '';
$smtpTo   = trim((string)(getenv('SMTP_TO') ?: $smtpUser));

if ($smtpUser === '' || $smtpPass === '' || $smtpTo === '') {
    http_response_code(503);
    echo json_encode(['ok' => false, 'error' => 'SMTP credentials are not configured.']);
    exit;
}

$servicesText = implode(', ', $servicesArr);
$esc = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = $smtpUser;
    $mail->Password   = $smtpPass;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port       = 465;
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom($smtpUser, 'GSS Website Enquiries');
    $mail->addAddress($smtpTo);
    $mail->addReplyTo($email, $fullName);

    $mail->Subject = "Site Assessment Enquiry - {$propertyType} ({$siteLocation})";
    $mail->isHTML(true);
    $mail->Body =
        '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #dfe6ef;border-radius:12px;overflow:hidden;color:#243447;">' .
        '<div style="background:#041226;padding:20px 24px;border-bottom:3px solid #F0B32A;">' .
        '<h2 style="margin:0;color:#fff;font-size:18px;">New Site Assessment Enquiry</h2></div>' .
        '<div style="padding:24px;background:#fff;font-size:14px;line-height:1.6;">' .
        '<p><strong>Full Name:</strong> ' . $esc($fullName) . '</p>' .
        '<p><strong>Company / RWA:</strong> ' . $esc($company) . '</p>' .
        '<p><strong>Email:</strong> ' . $esc($email) . '</p>' .
        '<p><strong>Phone:</strong> ' . $esc($phone) . '</p>' .
        '<p><strong>Property / Industry:</strong> ' . $esc($propertyType) . '</p>' .
        '<p><strong>Required Services:</strong> ' . $esc($servicesText) . '</p>' .
        '<p><strong>Site Location:</strong> ' . $esc($siteLocation) . '</p>' .
        '<hr style="border:none;border-top:1px solid #e5e9f0;margin:16px 0;" />' .
        '<p><strong>Message:</strong><br/>' . nl2br($esc($message)) . '</p>' .
        '</div></div>';

    $mail->AltBody =
        "New Site Assessment Enquiry\n" .
        "Full Name: {$fullName}\n" .
        "Company / RWA: {$company}\n" .
        "Email: {$email}\n" .
        "Phone: {$phone}\n" .
        "Property / Industry: {$propertyType}\n" .
        "Required Services: {$servicesText}\n" .
        "Site Location: {$siteLocation}\n\n" .
        "Message:\n{$message}\n";

    $mail->send();
    echo json_encode(['ok' => true, 'message' => 'Thank you. Your enquiry has been emailed to GSS.']);
} catch (Exception $e) {
    error_log('PHPMailer error: ' . $mail->ErrorInfo);
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Unable to send email right now. Please contact GSS directly.']);
}

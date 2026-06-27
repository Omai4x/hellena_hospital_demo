<?php
/**
 * Hellena Hospital - Appointment Request Handler (cPanel mail version)
 */

header('Content-Type: application/json');

// Response template
$response = [
    'success' => false,
    'message' => ''
];

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method'
    ]);
    exit;
}

// ─────────────────────────────
// SANITIZE INPUT
// ─────────────────────────────
function clean($data) {
    return htmlspecialchars(trim($data), ENT_QUOTES, 'UTF-8');
}

// ─────────────────────────────
// HONEYPOT — silently drop bot submissions
// (return success so bots don't learn the trap)
// ─────────────────────────────
if (!empty($_POST['website'])) {
    echo json_encode([
        'success' => true,
        'message' => 'Appointment request sent successfully'
    ]);
    exit;
}

$first_name = isset($_POST['first_name']) ? clean($_POST['first_name']) : '';
$last_name  = isset($_POST['last_name']) ? clean($_POST['last_name']) : '';
$email      = isset($_POST['email']) ? trim($_POST['email']) : '';
$phone      = isset($_POST['phone']) ? clean($_POST['phone']) : '';
$date       = isset($_POST['appointment_date']) ? $_POST['appointment_date'] : '';
$service    = isset($_POST['service']) ? clean($_POST['service']) : '';
$notes      = isset($_POST['notes']) ? clean($_POST['notes']) : '';

// ─────────────────────────────
// VALIDATION
// ─────────────────────────────
if (!$first_name || !$last_name || !$email || !$phone || !$date || !$service) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please fill all required fields'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid email address'
    ]);
    exit;
}

// Date validation
if (strtotime($date) < strtotime(date('Y-m-d'))) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Appointment date must be in the future'
    ]);
    exit;
}

// ─────────────────────────────
// EMAIL CONFIG (IMPORTANT)
// ─────────────────────────────
$hospital_email = 'info@hellenahospital.com'; // MUST exist in cPanel
$from_email     = 'info@hellenahospital.com';

// ─────────────────────────────
// BUILD EMAIL CONTENT
// ─────────────────────────────
$subject = "New Appointment Request";

$body = "
New Appointment Request
=========================

Patient Information:
Name: $first_name $last_name
Email: $email
Phone: $phone

Appointment Details:
Date: $date
Service: $service

Notes:
$notes

-------------------------
Submitted: " . date('Y-m-d H:i:s') . "
IP: " . $_SERVER['REMOTE_ADDR'] . "
";

// ─────────────────────────────
// HEADERS (FIXED FOR CPANEL)
// ─────────────────────────────
$headers  = "From: Hellena Hospital <$from_email>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Return-Path: $from_email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

// ─────────────────────────────
// SEND MAIN EMAIL
// ─────────────────────────────
$mail_sent = mail($hospital_email, $subject, $body, $headers);

if (!$mail_sent) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Failed to send appointment. Try again or call hospital.'
    ]);
    exit;
}

// ─────────────────────────────
// SEND CONFIRMATION TO PATIENT
// ─────────────────────────────
$confirm_subject = "Appointment Request Received";

$confirm_body = "
Dear $first_name $last_name,

Thank you for contacting Hellena Hospital.

We have received your appointment request:

Service: $service
Preferred Date: $date

We will contact you shortly to confirm your appointment.

For urgent cases, call:
+234 916 447 4223
+234 802 626 9356

Regards,
Hellena Hospital
";

// Patient headers
$confirm_headers  = "From: Hellena Hospital <$from_email>\r\n";
$confirm_headers .= "Reply-To: $from_email\r\n";
$confirm_headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Send (silent fail allowed)
@mail($email, $confirm_subject, $confirm_body, $confirm_headers);

// ─────────────────────────────
// SUCCESS RESPONSE
// ─────────────────────────────
echo json_encode([
    'success' => true,
    'message' => 'Appointment request sent successfully'
]);

exit;
?>
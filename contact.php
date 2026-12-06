<?php
/**
 * Carlet contact form handler.
 * Receives the form from contact.html and emails it to $to.
 */

// ---- Settings -------------------------------------------------------------
$to       = 'sreejithparali1516@gmail.com';
// Use an address on your own domain once the site is live (better deliverability),
// e.g. 'no-reply@yourdomain.com'. Replies still go to the visitor's email if given.
$from     = 'no-reply@carlet.local';
$siteName = 'Carlet';
// ---------------------------------------------------------------------------

function respond($ok, $error = '', $code = 200) {
    $wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;
    if ($wantsJson) {
        http_response_code($code);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'error' => $error]);
    } else {
        // Plain form post (JavaScript disabled): show a simple page.
        http_response_code($code);
        header('Content-Type: text/html; charset=utf-8');
        $msg = $ok ? 'Thank you! Your message has been sent.' : htmlspecialchars($error, ENT_QUOTES, 'UTF-8');
        echo '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
           . '<title>Contact — Carlet</title><body style="font-family:sans-serif;max-width:480px;margin:15vh auto;padding:0 20px;text-align:center">'
           . '<p style="font-size:18px">' . $msg . '</p><p><a href="contact.html">Back to the contact page</a></p></body>';
    }
    exit;
}

function clean($value, $max) {
    $value = trim((string)$value);
    $value = str_replace(["\r", "\n"], ' ', $value); // stop header injection in single-line fields
    return mb_substr($value, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request.', 405);
}

// Spam trap: bots fill the hidden field. Pretend success and send nothing.
if (!empty($_POST['website'])) {
    respond(true);
}

$name    = clean($_POST['name']  ?? '', 100);
$phone   = clean($_POST['phone'] ?? '', 20);
$email   = clean($_POST['email'] ?? '', 150);
$message = trim((string)($_POST['message'] ?? ''));
$message = mb_substr($message, 0, 3000);

if ($name === '')                                                   respond(false, 'Please enter your name.', 422);
if (!preg_match('/^[+()\d\s-]{7,20}$/', $phone))                    respond(false, 'Please enter a valid phone number.', 422);
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL))    respond(false, 'Please enter a valid email address or leave it empty.', 422);
if (mb_strlen($message) < 5)                                        respond(false, 'Please write a short message.', 422);

$subject = "New enquiry from $name — $siteName website";
$body  = "You have a new message from the $siteName contact form.\r\n\r\n";
$body .= "Name:    $name\r\n";
$body .= "Phone:   $phone\r\n";
$body .= "Email:   " . ($email !== '' ? $email : '(not provided)') . "\r\n\r\n";
$body .= "Message:\r\n$message\r\n";

$headers  = "From: $siteName Website <$from>\r\n";
if ($email !== '') {
    $headers .= "Reply-To: $name <$email>\r\n";
}
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

if (@mail($to, $encodedSubject, $body, $headers)) {
    respond(true);
}

respond(false, 'Sorry, we couldn’t send your message right now. Please call or email us instead.', 500);

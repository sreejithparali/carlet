<?php
/**
 * Carlet contact form handler.
 * Receives the form from contact.html and emails it using the settings in contact-config.php.
 * Sends through SMTP (recommended on Hostinger) when smtp_pass is set, otherwise PHP mail().
 */

$config = require __DIR__ . '/contact-config.php';
$siteName = 'Carlet';

function respond($ok, $error = '', $code = 200) {
    $wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;
    http_response_code($code);
    if ($wantsJson) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'error' => $error]);
    } else {
        // Plain form post (JavaScript disabled): show a simple page.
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

/** Read one SMTP reply (handles multi-line replies). Returns [code, text]. */
function smtp_read($fp) {
    $text = '';
    while (($line = fgets($fp, 1024)) !== false) {
        $text .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') break;
    }
    return [(int)substr($text, 0, 3), trim($text)];
}

/** Send one SMTP command and require a reply code in $expect. $label is used in errors (never the command itself: it may hold credentials). */
function smtp_cmd($fp, $cmd, array $expect, $label) {
    if ($cmd !== null) fwrite($fp, $cmd . "\r\n");
    [$code, $text] = smtp_read($fp);
    if (!in_array($code, $expect, true)) {
        throw new Exception("SMTP error at $label: $text");
    }
    return $text;
}

/** Minimal authenticated SMTP client (no libraries needed). Throws on failure. */
function smtp_send(array $c, array $to, $subject, $body, $replyTo, $replyName) {
    $host = $c['smtp_host'];
    $port = (int)$c['smtp_port'];
    $ssl  = ($port === 465);
    $fp = @stream_socket_client(($ssl ? 'ssl://' : 'tcp://') . $host . ':' . $port, $errno, $errstr, 15);
    if (!$fp) throw new Exception("Could not connect to $host:$port ($errstr)");
    stream_set_timeout($fp, 15);

    try {
        smtp_cmd($fp, null, [220], 'connect');
        smtp_cmd($fp, 'EHLO carlet.ae', [250], 'EHLO');
        if (!$ssl) {
            smtp_cmd($fp, 'STARTTLS', [220], 'STARTTLS');
            if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new Exception('Could not start TLS encryption.');
            }
            smtp_cmd($fp, 'EHLO carlet.ae', [250], 'EHLO');
        }
        smtp_cmd($fp, 'AUTH LOGIN', [334], 'AUTH');
        smtp_cmd($fp, base64_encode($c['smtp_user']), [334], 'username');
        smtp_cmd($fp, base64_encode($c['smtp_pass']), [235], 'login (check the mailbox address and password)');
        smtp_cmd($fp, 'MAIL FROM:<' . $c['from_email'] . '>', [250], 'MAIL FROM');
        foreach ($to as $rcpt) smtp_cmd($fp, 'RCPT TO:<' . $rcpt . '>', [250, 251], 'RCPT TO');
        smtp_cmd($fp, 'DATA', [354], 'DATA');

        $domain = substr(strrchr($c['from_email'], '@'), 1);
        $h  = 'Date: ' . date('r') . "\r\n";
        $h .= 'From: =?UTF-8?B?' . base64_encode($c['from_name']) . '?= <' . $c['from_email'] . ">\r\n";
        $h .= 'To: ' . implode(', ', $to) . "\r\n";
        if ($replyTo !== '') {
            $h .= 'Reply-To: =?UTF-8?B?' . base64_encode($replyName) . '?= <' . $replyTo . ">\r\n";
        }
        $h .= 'Subject: =?UTF-8?B?' . base64_encode($subject) . "?=\r\n";
        $h .= 'Message-ID: <' . bin2hex(random_bytes(8)) . '@' . $domain . ">\r\n";
        $h .= "MIME-Version: 1.0\r\n";
        $h .= "Content-Type: text/plain; charset=UTF-8\r\n";
        $h .= "Content-Transfer-Encoding: base64\r\n\r\n";
        // base64 body contains no lone dots, so no dot-stuffing is needed.
        $data = $h . chunk_split(base64_encode($body), 76, "\r\n");
        fwrite($fp, $data . ".\r\n");
        smtp_cmd($fp, null, [250], 'message accepted');
        @fwrite($fp, "QUIT\r\n");
    } finally {
        fclose($fp);
    }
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
$message = mb_substr(trim((string)($_POST['message'] ?? '')), 0, 3000);

if ($name === '')                                                   respond(false, 'Please enter your name.', 422);
if (!preg_match('/^[+()\d\s-]{7,20}$/', $phone))                    respond(false, 'Please enter a valid phone number.', 422);
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL))    respond(false, 'Please enter a valid email address or leave it empty.', 422);
if (mb_strlen($message) < 5)                                        respond(false, 'Please write a short message.', 422);

$subject = "New enquiry from $name — $siteName website";
$body  = "You have a new message from the $siteName contact form.\r\n\r\n";
$body .= "Name:    $name\r\n";
$body .= "Phone:   $phone\r\n";
$body .= "Email:   " . ($email !== '' ? $email : '(not provided)') . "\r\n\r\n";
$body .= "Message:\r\n" . str_replace(["\r\n", "\r", "\n"], "\r\n", $message) . "\r\n";

$to = array_values(array_filter((array)$config['to'], fn($a) => filter_var($a, FILTER_VALIDATE_EMAIL)));
if (!$to) respond(false, 'Mail settings are incomplete (no valid recipient).', 500);

$failure = '';
$sent = false;

if (!empty($config['smtp_pass'])) {
    try {
        smtp_send($config, $to, $subject, $body, $email, $name);
        $sent = true;
    } catch (Throwable $e) {
        $failure = $e->getMessage();
        error_log('[carlet contact] ' . $failure);
    }
} else {
    $headers  = 'From: ' . $config['from_name'] . ' <' . $config['from_email'] . ">\r\n";
    if ($email !== '') $headers .= "Reply-To: $name <$email>\r\n";
    $headers .= "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";
    $sent = @mail(implode(',', $to), '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . $config['from_email']);
    if (!$sent) {
        $failure = 'PHP mail() returned false.';
        error_log('[carlet contact] ' . $failure);
    }
}

if ($sent) respond(true);

respond(false, !empty($config['debug']) ? $failure : 'Sorry, we couldn’t send your message right now. Please call or email us instead.', 500);

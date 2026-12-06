<?php
/**
 * Carlet contact form settings.
 * Edit the values below, then upload this file next to contact.php.
 * (This file only returns settings and prints nothing, so visitors cannot read it in a browser.)
 */
return [
    // Who receives the enquiries. Add more addresses to the list if needed,
    // e.g. ['sreejithparali1516@gmail.com', 'sales@carlet.ae', 'info@carlet.ae']
    'to' => ['sreejithparali1516@gmail.com'],

    // The "From" address. On Hostinger this must be a real mailbox on your domain.
    'from_email' => 'info@carlet.ae',
    'from_name'  => 'Carlet Website',

    // Hostinger SMTP. Create the mailbox in hPanel > Emails, then put its password here.
    // Leave smtp_pass empty to use PHP's built-in mail() instead.
    'smtp_host'   => 'smtp.hostinger.com',
    'smtp_port'   => 465,                 // 465 = SSL, 587 = STARTTLS
    'smtp_user'   => 'info@carlet.ae',    // the full mailbox address
    'smtp_pass'   => '',                  // <-- mailbox password

    // Set to true only while testing: shows the real error in the form instead of a generic message.
    'debug' => false,
];

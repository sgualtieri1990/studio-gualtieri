<?php

/**
 * Nimmt das Prototyp-Formular an und schickt es per Mail weiter.
 * Läuft auf dem Webspace von one.com (Apache + PHP), nicht im Dev-Server.
 *
 * Absender muss auf der eigenen Domain liegen, sonst verwerfen die
 * Mailserver die Nachricht als Fälschung. Antworten geht per Reply-To
 * direkt an den Interessenten.
 */

declare(strict_types=1);

const RECIPIENT = 'email@stefano-gualtieri.info';
const SENDER = 'website@stefano-gualtieri.info';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

/** Ohne `never`-Typ, damit das Skript auch unter PHP 7.4 läuft. */
function respond(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'method']);
}

$raw = file_get_contents('php://input');
$payload = is_string($raw) ? json_decode($raw, true) : null;
if (!is_array($payload)) {
    $payload = $_POST;
}

$field = static fn(string $key): string => trim((string) ($payload[$key] ?? ''));

$name = $field('name');
$email = $field('email');
$url = $field('url');

// Honigtopf: das Feld ist unsichtbar, nur Bots füllen es aus.
// Für sie sieht die Antwort wie ein Erfolg aus, verschickt wird nichts.
if ($field('company') !== '') {
    respond(200, ['ok' => true]);
}

$invalid = [];
if ($name === '' || mb_strlen($name) > 120) {
    $invalid[] = 'name';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $invalid[] = 'email';
}
if (!filter_var($url, FILTER_VALIDATE_URL) || !preg_match('#^https?://#i', $url)) {
    $invalid[] = 'url';
}
if ($invalid !== []) {
    respond(422, ['ok' => false, 'error' => 'invalid', 'fields' => $invalid]);
}

// Zeilenumbrüche in Kopfzeilen würden fremde Empfänger einschmuggeln.
$header = static fn(string $value): string => str_replace(["\r", "\n"], ' ', $value);

$subject = '=?UTF-8?B?' . base64_encode('Prototyp-Anfrage von ' . $name) . '?=';

$body = implode("\n", [
    'Name:  ' . $name,
    'Mail:  ' . $email,
    'Seite: ' . $url,
    '',
    'Eingegangen: ' . date('d.m.Y, H:i'),
    'Herkunft:    ' . ($_SERVER['HTTP_REFERER'] ?? 'unbekannt'),
]);

$headers = implode("\r\n", [
    'From: SG Lab <' . SENDER . '>',
    'Reply-To: ' . $header($name) . ' <' . $header($email) . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
]);

// Manche Webspaces verbieten den fünften Parameter. Dann ohne ihn nochmal.
$sent = @mail(RECIPIENT, $subject, $body, $headers, '-f' . SENDER);
if (!$sent) {
    $sent = @mail(RECIPIENT, $subject, $body, $headers);
}

respond($sent ? 200 : 502, ['ok' => $sent]);

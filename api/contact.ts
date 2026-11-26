import type { VercelRequest, VercelResponse } from '@vercel/node';

interface ValidatedContactPayload {
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly locale: 'en' | 'ru';
}

type ParseResult =
  | { readonly kind: 'honeypot' }
  | { readonly kind: 'invalid'; readonly error: string; readonly fields?: Readonly<Record<string, string>> }
  | { readonly kind: 'valid'; readonly data: ValidatedContactPayload };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_NAME_LEN = 100;
const MAX_EMAIL_LEN = 254;
const MAX_MESSAGE_LEN = 4000;
const TELEGRAM_TIMEOUT_MS = 8000;

export function escapeTelegramHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function readStringField(record: Record<string, unknown>, key: string): string {
  const value = record[key];
  return typeof value === 'string' ? value.trim() : '';
}

function parseRawBody(raw: unknown): Record<string, unknown> | null {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }

  if (typeof raw === 'string' && raw.trim().length > 0) {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return null;
    }
  }

  return null;
}

export function validateContactPayload(raw: unknown): ParseResult {
  const body = parseRawBody(raw);
  if (!body) {
    return { kind: 'invalid', error: 'Invalid JSON payload' };
  }

  const honeypot = readStringField(body, 'website');
  if (honeypot.length > 0) {
    return { kind: 'honeypot' };
  }

  const name = readStringField(body, 'name');
  const email = readStringField(body, 'email');
  const message = readStringField(body, 'message');
  const rawLocale = readStringField(body, 'locale');
  const locale: 'en' | 'ru' = rawLocale === 'ru' ? 'ru' : 'en';

  const fields: Record<string, string> = {};

  if (name.length < 2 || name.length > MAX_NAME_LEN) {
    fields.name = `Name must be between 2 and ${MAX_NAME_LEN} characters.`;
  }

  if (!email || email.length > MAX_EMAIL_LEN || !EMAIL_PATTERN.test(email)) {
    fields.email = 'Valid email address is required.';
  }

  if (message.length < 10 || message.length > MAX_MESSAGE_LEN) {
    fields.message = `Message must be between 10 and ${MAX_MESSAGE_LEN} characters.`;
  }

  if (Object.keys(fields).length > 0) {
    return { kind: 'invalid', error: 'Validation failed', fields };
  }

  return {
    kind: 'valid',
    data: { name, email, message, locale },
  };
}

export function formatTelegramMessage(data: ValidatedContactPayload): string {
  const langLabel = data.locale === 'ru' ? 'RU' : 'EN';
  return [
    '<b>Новая заявка с портфолио ULAR.</b>',
    '',
    `<b>Имя:</b> ${escapeTelegramHtml(data.name)}`,
    `<b>Email:</b> ${escapeTelegramHtml(data.email)}`,
    `<b>Язык:</b> ${langLabel}`,
    '',
    '<b>Сообщение:</b>',
    escapeTelegramHtml(data.message),
  ].join('\n');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const parsed = validateContactPayload(req.body);

  if (parsed.kind === 'honeypot') {
    return res.status(200).json({ ok: true });
  }

  if (parsed.kind === 'invalid') {
    return res.status(400).json({
      ok: false,
      error: parsed.error,
      ...(parsed.fields ? { fields: parsed.fields } : {}),
    });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return res.status(503).json({
      ok: false,
      code: 'TELEGRAM_NOT_CONFIGURED',
      error: 'Telegram delivery is not configured on the server.',
    });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TELEGRAM_TIMEOUT_MS);

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: formatTelegramMessage(parsed.data),
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
        signal: controller.signal,
      },
    );

    if (!telegramResponse.ok) {
      console.error(`Telegram API returned HTTP ${telegramResponse.status}`);
      return res.status(500).json({
        ok: false,
        error: 'Failed to deliver message.',
      });
    }

    const result: unknown = await telegramResponse.json().catch(() => null);
    const delivered =
      Boolean(result) &&
      typeof result === 'object' &&
      'ok' in (result as Record<string, unknown>) &&
      (result as Record<string, unknown>).ok === true;

    if (!delivered) {
      console.error('Telegram API returned an unsuccessful response body');
      return res.status(500).json({
        ok: false,
        error: 'Failed to deliver message.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    const reason = error instanceof Error ? error.name : 'UnknownError';
    console.error(`Telegram delivery failed (${reason})`);
    return res.status(500).json({
      ok: false,
      error: 'Failed to deliver message.',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

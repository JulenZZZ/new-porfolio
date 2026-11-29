/**
 * Contact form endpoint: POST /api/contact (Vercel Function).
 * Validates on the server, filters basic spam and forwards the message by
 * email through Resend. Nothing is stored.
 *
 * Environment variables (set in Vercel, never in the Angular code):
 *   RESEND_API_KEY      required
 *   CONTACT_TO_EMAIL    required, inbox that receives the messages
 *   CONTACT_FROM_EMAIL  optional, needs a domain verified in Resend
 */

const RESEND_URL = 'https://api.resend.com/emails';
/* Resend's test sender only delivers to the account owner's own address. */
const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>';
const MAX_BODY_CHARS = 10_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;

/* Best effort only: each function instance keeps its own memory. */
const recent = new Map<string, number[]>();

function reply(status: number, error?: string, headers?: Record<string, string>): Response {
  return Response.json(error ? { ok: false, error } : { ok: true }, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function rateLimited(client: string, now: number): boolean {
  const hits = (recent.get(client) ?? []).filter((time) => now - time < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) return true;
  hits.push(now);
  if (recent.size > 1000) recent.clear();
  recent.set(client, hits);
  return false;
}

/** Browsers send `Origin` on POST: reject forms hosted on other sites. */
function foreignOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  const host = request.headers.get('host') ?? new URL(request.url).host;
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

export async function handleContact(request: Request): Promise<Response> {
  if (request.method !== 'POST') return reply(405, 'method_not_allowed', { Allow: 'POST' });
  if (foreignOrigin(request)) return reply(403, 'forbidden');
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return reply(415, 'invalid');
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return reply(413, 'invalid');
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return reply(400, 'invalid');
    body = parsed as Record<string, unknown>;
  } catch {
    return reply(400, 'invalid');
  }

  /* Honeypot: people never see this field. Pretend success to bots. */
  if (text(body['website'])) return reply(200);

  const name = text(body['name']).replace(/[\r\n]+/g, ' ');
  const email = text(body['email']);
  const message = text(body['message']);
  if (
    name.length < 2 ||
    name.length > 80 ||
    email.length > 254 ||
    !EMAIL.test(email) ||
    message.length < 10 ||
    message.length > 4000
  ) {
    return reply(400, 'invalid');
  }

  const client = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(client, Date.now())) return reply(429, 'rate_limited');

  const key = process.env['RESEND_API_KEY'];
  const to = process.env['CONTACT_TO_EMAIL'];
  if (!key || !to) return reply(503, 'not_configured');

  try {
    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'User-Agent': 'portfolio-contact-form',
      },
      /* Plain text only, so visitor input is never rendered as HTML. */
      body: JSON.stringify({
        from: process.env['CONTACT_FROM_EMAIL'] || DEFAULT_FROM,
        to: [to],
        reply_to: email,
        subject: `Portfolio contact: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      /* Status only: logs must not contain the visitor's data. */
      console.error(`Contact email failed with status ${response.status}`);
      return reply(502, 'send_failed');
    }
  } catch {
    console.error('Contact email request failed');
    return reply(502, 'send_failed');
  }
  return reply(200);
}

export default { fetch: handleContact };

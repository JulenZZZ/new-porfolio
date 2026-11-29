// Run with: npm run test:api (Node's test runner; no email is ever sent).
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it, mock } from 'node:test';
import { handleContact } from '../../api/contact.ts';

const VALID = { name: 'Ada Lovelace', email: 'ada@example.com', message: 'Hello, I have a project.' };
let client = 0;
let sent;

function request(body = VALID, { method = 'POST', headers = {} } = {}) {
  return new Request('https://site.test/api/contact', {
    method,
    headers: {
      'content-type': 'application/json',
      host: 'site.test',
      origin: 'https://site.test',
      'x-forwarded-for': `10.0.0.${++client}`,
      ...headers,
    },
    body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
  });
}

describe('POST /api/contact', () => {
  beforeEach(() => {
    process.env.RESEND_API_KEY = 'test-key';
    process.env.CONTACT_TO_EMAIL = 'owner@example.com';
    delete process.env.CONTACT_FROM_EMAIL;
    sent = mock.method(globalThis, 'fetch', async () => Response.json({ id: 'test' }));
    mock.method(console, 'error', () => {});
  });
  afterEach(() => mock.restoreAll());

  it('emails a valid message with the visitor as reply-to', async () => {
    const response = await handleContact(request());
    assert.equal(response.status, 200);
    assert.equal(sent.mock.callCount(), 1);
    const [url, init] = sent.mock.calls[0].arguments;
    assert.equal(url, 'https://api.resend.com/emails');
    const payload = JSON.parse(init.body);
    assert.deepEqual(payload.to, ['owner@example.com']);
    assert.equal(payload.reply_to, 'ada@example.com');
    assert.match(payload.text, /I have a project/);
    assert.equal(payload.html, undefined);
  });

  it('keeps line breaks out of the subject', async () => {
    await handleContact(request({ ...VALID, name: 'Ada\r\nBcc: x@example.com' }));
    assert.doesNotMatch(JSON.parse(sent.mock.calls[0].arguments[1].body).subject, /[\r\n]/);
  });

  for (const [label, body] of [
    ['a short name', { ...VALID, name: 'A' }],
    ['a bad email', { ...VALID, email: 'not-an-email' }],
    ['several recipients', { ...VALID, email: 'a@example.com,b@example.com' }],
    ['a short message', { ...VALID, message: 'hi' }],
    ['a very long message', { ...VALID, message: 'x'.repeat(4001) }],
    ['non-string values', { ...VALID, name: 42 }],
    ['broken JSON', '{'],
    ['a JSON null', 'null'],
  ]) {
    it(`rejects ${label}`, async () => {
      assert.equal((await handleContact(request(body))).status, 400);
      assert.equal(sent.mock.callCount(), 0);
    });
  }

  it('rejects oversized bodies', async () => {
    const response = await handleContact(request({ ...VALID, extra: 'x'.repeat(11_000) }));
    assert.equal(response.status, 413);
  });

  it('silently drops honeypot submissions', async () => {
    const response = await handleContact(request({ ...VALID, website: 'https://spam.test' }));
    assert.equal(response.status, 200);
    assert.equal(sent.mock.callCount(), 0);
  });

  it('only accepts POST', async () => {
    const response = await handleContact(request(VALID, { method: 'GET' }));
    assert.equal(response.status, 405);
    assert.equal(response.headers.get('allow'), 'POST');
  });

  it('rejects other origins and other content types', async () => {
    const foreign = request(VALID, { headers: { origin: 'https://evil.test' } });
    assert.equal((await handleContact(foreign)).status, 403);
    const form = request(VALID, { headers: { 'content-type': 'text/plain' } });
    assert.equal((await handleContact(form)).status, 415);
    assert.equal(sent.mock.callCount(), 0);
  });

  it('limits repeated messages from one client', async () => {
    const headers = { 'x-forwarded-for': '203.0.113.9' };
    for (let i = 0; i < 5; i++) {
      assert.equal((await handleContact(request(VALID, { headers }))).status, 200);
    }
    assert.equal((await handleContact(request(VALID, { headers }))).status, 429);
  });

  it('reports a missing configuration without calling the provider', async () => {
    delete process.env.RESEND_API_KEY;
    const response = await handleContact(request());
    assert.equal(response.status, 503);
    assert.equal(sent.mock.callCount(), 0);
  });

  it('hides provider errors from the visitor', async () => {
    sent.mock.mockImplementation(async () => new Response('secret detail', { status: 403 }));
    const response = await handleContact(request());
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { ok: false, error: 'send_failed' });
  });

  it('handles network failures', async () => {
    sent.mock.mockImplementation(async () => {
      throw new Error('offline');
    });
    assert.equal((await handleContact(request())).status, 502);
  });
});

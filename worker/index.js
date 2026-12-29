/* Remehdy — contact form endpoint.
   The site itself is served as static files; only /api/* reaches this code. */

const INBOX = 'info@remehdy.com';
const SENDER = { email: 'website@remehdy.com', name: 'Remehdy website' };
const MAX_BODY = 20000; // bytes
// Proves to Google Search Console that this site is ours. Keep it.
const GOOGLE_FILE = '/google6d860ee7579891fd.html';

const reply = (status, success) =>
  Response.json({ success }, { status, headers: { 'Cache-Control': 'no-store' } });

// One line of plain text, trimmed to a maximum length
const line = (value, max) =>
  (typeof value === 'string' ? value : '').replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim().slice(0, max);

async function contact(request, env) {
  if (request.method !== 'POST') return reply(405, false);
  // Only our own pages may post here
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(403, false);
  if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) return reply(415, false);

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  if (!(await env.CONTACT_LIMIT.limit({ key: ip })).success) return reply(429, false);

  const raw = await request.arrayBuffer();
  if (raw.byteLength > MAX_BODY) return reply(413, false);
  let data;
  try { data = JSON.parse(new TextDecoder().decode(raw)); } catch { return reply(400, false); }
  if (!data || typeof data !== 'object') return reply(400, false);

  if (data.website_url) return reply(200, true); // spam trap filled in: drop it quietly

  const name = line(data.name, 100);
  const business = line(data.business, 100);
  const digits = line(data.phone, 40).replace(/\D/g, '');
  const message = (typeof data.request === 'string' ? data.request : '').trim().slice(0, 6000);
  if (name.length < 2 || digits.length < 9 || digits.length > 15 || !message) return reply(400, false);

  try {
    await env.EMAIL.send({
      from: SENDER,
      to: INBOX,
      subject: 'New website request: ' + (business || name),
      text: message + '\n\n—\nSent from the contact form on remehdy.com'
    });
  } catch (err) {
    console.error('Contact email failed', err && err.code, err && err.message);
    return reply(502, false); // the page then offers WhatsApp instead
  }
  return reply(200, true);
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/api/contact') return contact(request, env);
    if (path === GOOGLE_FILE) return new Response('google-site-verification: ' + GOOGLE_FILE.slice(1), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    return new Response(null, { status: 404 });
  }
};

import type { APIRoute } from 'astro';
import { EMAIL_RE, json, clean, escapeHtml, looksLikeSpam, tooManyLinks, sendNotification } from '../../lib/mailer';
import { UI } from '../../i18n/ui';
import { COMPANY } from '../../config/site';

/**
 * Contact form endpoint (Vercel serverless function).
 *
 * - Server-side validation of every field
 * - Anti-spam: honeypot field + minimum fill time + link count limit
 * - Sends through the shared mailer (src/lib/mailer.ts) only when RESEND_API_KEY and CONTACT_TO_EMAIL are set.
 *   Otherwise it answers 503 `not_configured` and NEVER pretends the message was sent.
 */
export const prerender = false;

const SECTORS = ['health', 'industry', 'public', 'realEstate', 'research', 'other'];
const SUBJECTS = ['project', 'resilience', 'flexibility', 'research', 'ces', 'press', 'other'];

/** Plain HTML answer for browsers without JavaScript (the static contact page cannot read a status). */
function htmlReply(lang: 'fr' | 'en', status: number, body: Record<string, unknown>) {
  const f = UI[lang].form;
  const code = String(body.code ?? (body.ok ? 'sent' : 'error'));
  const text = body.ok ? f.success
    : code === 'not_configured' ? f.notConfigured
    : code === 'invalid' ? f.invalid
    : code === 'spam' ? f.spam
    : f.error;
  const back = lang === 'en' ? '/en/contact/' : '/fr/contact/';
  const backLabel = lang === 'en' ? 'Back to the contact page' : 'Retour à la page contact';
  const mail = body.ok ? '' : `<p><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></p>`;
  const page = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Responsive Utility</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#04111b;color:#f3f6f5;font:17px/1.6 system-ui,sans-serif;padding:24px}main{max-width:560px}a{color:#6bddce}</style></head>
<body><main><p>${escapeHtml(text)}</p>${mail}<p><a href="${back}">${backLabel}</a></p></main></body></html>`;
  return new Response(page, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

export const POST: APIRoute = async ({ request }) => {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { ok: false, code: 'bad_request' });
  }

  const lang = form.get('lang') === 'en' ? 'en' : 'fr';
  const reply = (status: number, body: Record<string, unknown>) =>
    wantsJson ? json(status, body) : htmlReply(lang, status, body);

  // Anti-spam
  if (looksLikeSpam(form)) return reply(400, { ok: false, code: 'spam' });

  const data = {
    name: clean(form.get('name'), 120),
    organization: clean(form.get('organization'), 160),
    email: clean(form.get('email'), 200),
    sector: clean(form.get('sector'), 40),
    subject: clean(form.get('subject'), 40),
    message: clean(form.get('message'), 5000),
    consent: form.get('consent') === 'yes',
  };

  const fields: Record<string, string> = {};
  if (data.name.length < 2) fields.name = 'invalid';
  if (data.organization.length < 2) fields.organization = 'invalid';
  if (!EMAIL_RE.test(data.email)) fields.email = 'invalid';
  if (!SECTORS.includes(data.sector)) fields.sector = 'invalid';
  if (!SUBJECTS.includes(data.subject)) fields.subject = 'invalid';
  if (data.message.length < 20) fields.message = 'invalid';
  if (!data.consent) fields.consent = 'invalid';
  if (Object.keys(fields).length) return reply(400, { ok: false, code: 'invalid', fields });

  if (tooManyLinks(data.message)) return reply(400, { ok: false, code: 'spam' });

  const subjectLine = `[Site ${lang.toUpperCase()}] ${data.subject} · ${data.organization}`;
  const text = [
    `Nom : ${data.name}`,
    `Organisation : ${data.organization}`,
    `Email : ${data.email}`,
    `Secteur : ${data.sector}`,
    `Sujet : ${data.subject}`,
    `Langue : ${lang}`,
    '',
    data.message,
  ].join('\n');

  const sent = await sendNotification({ subject: subjectLine, text, replyTo: data.email });
  if (!sent.ok) return reply(sent.code === 'not_configured' ? 503 : 502, { ok: false, code: sent.code });

  return reply(200, { ok: true, code: 'sent' });
};

export const GET: APIRoute = () => json(405, { ok: false, code: 'method_not_allowed' });

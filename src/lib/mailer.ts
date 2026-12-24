import { FORM_CONFIG, isMailConfigured } from '../config/form';

/**
 * Shared delivery and anti-spam helpers for every form endpoint (/api/contact, /api/lead).
 * One delivery channel (Resend HTTP API, configured through environment variables) and one
 * recipient mailbox, so the institutional site and the CES pages never create duplicate circuits.
 */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

export const clean = (v: FormDataEntryValue | null | undefined, max: number) =>
  String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Honeypot + minimum/maximum fill time. Returns true when the submission looks automated. */
export function looksLikeSpam(form: FormData): boolean {
  const honeypot = clean(form.get('website'), 200);
  const ts = Number(form.get('ts'));
  const elapsed = Date.now() - ts;
  return Boolean(honeypot) || !Number.isFinite(ts) || elapsed < FORM_CONFIG.minFillMs || elapsed > FORM_CONFIG.maxFillMs;
}

export const tooManyLinks = (text: string) => (text.match(/https?:\/\//gi) || []).length > FORM_CONFIG.maxLinks;

export { isMailConfigured };

export type SendResult = { ok: true } | { ok: false; code: 'not_configured' | 'provider_error' };

/** Sends a plain-text notification to the configured mailbox. Never reports success unless the provider accepted it. */
export async function sendNotification(opts: { subject: string; text: string; replyTo?: string }): Promise<SendResult> {
  if (!isMailConfigured()) return { ok: false, code: 'not_configured' };
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${FORM_CONFIG.apiKey()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FORM_CONFIG.from(),
        to: [FORM_CONFIG.to()],
        ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
        subject: opts.subject,
        text: opts.text,
        html: `<pre style="font-family:system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(opts.text)}</pre>`,
      }),
    });
    if (!res.ok) {
      console.error('Form delivery: provider error', res.status);
      return { ok: false, code: 'provider_error' };
    }
    return { ok: true };
  } catch (err) {
    console.error('Form delivery: network error', err);
    return { ok: false, code: 'provider_error' };
  }
}

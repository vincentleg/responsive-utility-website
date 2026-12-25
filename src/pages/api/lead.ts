import type { APIRoute } from 'astro';
import { EMAIL_RE, json, clean, looksLikeSpam, tooManyLinks, sendNotification } from '../../lib/mailer';
import { cesEn } from '../../content/ces/en';

/**
 * CES forms endpoint: the four-step resilience assessment and the "Contact the team" form.
 *
 * - Same delivery channel and anti-spam rules as /api/contact (src/lib/mailer.ts), no second circuit.
 * - Multiple-choice answers are sent as option indexes and checked against the closed lists below,
 *   so nothing outside the questionnaire can be injected. The notification uses the English labels.
 * - No health data is requested; the free-text fields carry an explicit warning in the form.
 * - Answers 503 `not_configured` while the mailbox is not set up and never pretends a request was received.
 */
export const prerender = false;

const A = cesEn.form.assess;
const T = cesEn.form.team;
const COUNTRIES = [...cesEn.form.countries, cesEn.form.otherCountry];

type Fields = Record<string, string>;

const indexes = (form: FormData, key: string, list: readonly string[]) =>
  [...new Set(form.getAll(key).map((v) => Number(v)))].filter((n) => Number.isInteger(n) && n >= 0 && n < list.length);
const one = (form: FormData, key: string, list: readonly string[]) => {
  const n = Number(form.get(key));
  return Number.isInteger(n) && n >= 0 && n < list.length ? n : -1;
};
const labels = (idx: number[], list: readonly string[]) => (idx.length ? idx.map((i) => list[i]).join('; ') : '-');

export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { ok: false, code: 'bad_request' });
  }
  if (looksLikeSpam(form)) return json(400, { ok: false, code: 'spam' });

  const lang = form.get('lang') === 'fr' ? 'fr' : 'en';
  const type = form.get('form_type') === 'team' ? 'team' : 'assessment';
  const source = clean(form.get('source'), 40).replace(/[^a-z0-9-]/gi, '');
  const page = clean(form.get('page'), 120);
  const fields: Fields = {};
  let subject = '';
  let text = '';
  let replyTo = '';

  if (type === 'assessment') {
    const d = {
      firstName: clean(form.get('first_name'), 80),
      lastName: clean(form.get('last_name'), 80),
      email: clean(form.get('email'), 200),
      organization: clean(form.get('organization'), 160),
      jobTitle: clean(form.get('job_title'), 120),
      country: clean(form.get('country'), 80),
      phone: clean(form.get('phone'), 40),
      q1: indexes(form, 'q1', A.q1o),
      q1Other: clean(form.get('q1_other'), 200),
      q2: one(form, 'q2', A.q2o),
      location: clean(form.get('location'), 200),
      q3: indexes(form, 'q3', A.q3o),
      q3Other: clean(form.get('q3_other'), 200),
      q4: indexes(form, 'q4', A.q4o),
      q5: indexes(form, 'q5', A.q5o),
      q6: one(form, 'q6', A.q6o),
      comments: clean(form.get('comments'), 2000),
      consent: form.get('consent') === 'yes',
      call: form.get('call') === 'yes',
      news: form.get('news') === 'yes',
    };
    if (d.firstName.length < 1) fields.first_name = 'required';
    if (d.lastName.length < 1) fields.last_name = 'required';
    if (!EMAIL_RE.test(d.email)) fields.email = 'invalid';
    if (d.organization.length < 2) fields.organization = 'required';
    if (d.jobTitle.length < 2) fields.job_title = 'required';
    if (!COUNTRIES.includes(d.country)) fields.country = 'required';
    if (d.phone && !/^[+0-9 ().-]{6,40}$/.test(d.phone)) fields.phone = 'invalid';
    if (!d.q1.length) fields.q1 = 'required';
    if (d.q1.includes(A.q1o.length - 1) && !d.q1Other) fields.q1_other = 'required';
    if (d.q2 < 0) fields.q2 = 'required';
    if (!d.q3.length) fields.q3 = 'required';
    if (d.q3.length > 2) fields.q3 = 'max';
    if (d.q3.includes(A.q3o.length - 1) && !d.q3Other) fields.q3_other = 'required';
    if (!d.q4.length) fields.q4 = 'required';
    if (!d.q5.length) fields.q5 = 'required';
    if (d.q6 < 0) fields.q6 = 'required';
    if (!d.consent) fields.consent = 'required';
    if (Object.keys(fields).length) return json(400, { ok: false, code: 'invalid', fields });
    if (tooManyLinks(d.comments + d.location)) return json(400, { ok: false, code: 'spam' });

    replyTo = d.email;
    subject = `[CES 2027 · Assessment] ${d.organization} · ${d.firstName} ${d.lastName}`;
    text = [
      `Form: free resilience assessment (form v3, consent 2026-12-24)`,
      `Language: ${lang} · Page: ${page || '-'} · Source: ${source || '-'}`,
      '',
      `Name: ${d.firstName} ${d.lastName}`,
      `Work email: ${d.email}`,
      `Organization: ${d.organization}`,
      `Job title: ${d.jobTitle}`,
      `Country: ${d.country}`,
      `Phone: ${d.phone || '-'}`,
      '',
      `Q1 ${A.q1}: ${labels(d.q1, A.q1o)}${d.q1Other ? ` (${d.q1Other})` : ''}`,
      `Q2 ${A.q2}: ${d.q2 >= 0 ? A.q2o[d.q2] : '-'}`,
      `Location: ${d.location || '-'}`,
      `Q3 ${A.q3}: ${labels(d.q3, A.q3o)}${d.q3Other ? ` (${d.q3Other})` : ''}`,
      `Q4 ${A.q4}: ${labels(d.q4, A.q4o)}`,
      `Q5 ${A.q5}: ${labels(d.q5, A.q5o)}`,
      `Q6 ${A.q6}: ${d.q6 >= 0 ? A.q6o[d.q6] : '-'}`,
      '',
      `Comments: ${d.comments || '-'}`,
      '',
      `Consent to processing: yes · Call requested: ${d.call ? 'yes' : 'no'} · News: ${d.news ? 'yes' : 'no'}`,
    ].join('\n');
  } else {
    const d = {
      fullName: clean(form.get('full_name'), 120),
      email: clean(form.get('email'), 200),
      organization: clean(form.get('organization'), 160),
      visitor: one(form, 'visitor_type', T.iamO),
      intent: one(form, 'intent', T.wantO),
      message: clean(form.get('message'), 3000),
      consent: form.get('consent') === 'yes',
    };
    if (d.fullName.length < 2) fields.full_name = 'required';
    if (!EMAIL_RE.test(d.email)) fields.email = 'invalid';
    if (d.organization.length < 2) fields.organization = 'required';
    if (d.visitor < 0) fields.visitor_type = 'required';
    if (d.intent < 0) fields.intent = 'required';
    if (!d.consent) fields.consent = 'required';
    if (Object.keys(fields).length) return json(400, { ok: false, code: 'invalid', fields });
    if (tooManyLinks(d.message)) return json(400, { ok: false, code: 'spam' });

    replyTo = d.email;
    subject = `[CES 2027 · ${T.iamO[d.visitor]}] ${d.organization} · ${d.fullName}`;
    text = [
      `Form: contact the team (consent 2026-12-24)`,
      `Language: ${lang} · Page: ${page || '-'} · Source: ${source || '-'}`,
      '',
      `Name: ${d.fullName}`,
      `Email: ${d.email}`,
      `Organization: ${d.organization}`,
      `Visitor type: ${T.iamO[d.visitor]}`,
      `Wants: ${T.wantO[d.intent]}`,
      '',
      d.message || '(no message)',
    ].join('\n');
  }

  const sent = await sendNotification({ subject, text, replyTo });
  if (!sent.ok) return json(sent.code === 'not_configured' ? 503 : 502, { ok: false, code: sent.code });
  return json(200, { ok: true, code: 'sent' });
};

export const GET: APIRoute = () => json(405, { ok: false, code: 'method_not_allowed' });

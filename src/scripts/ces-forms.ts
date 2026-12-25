/**
 * CES forms: four-step resilience assessment and "Contact the team".
 * Client-side checks mirror the server rules in /api/lead. The form never claims a request
 * was received unless the server answered 200; offline and "not configured" states say so plainly
 * and offer a prefilled email instead.
 */
type Msg = Record<string, any>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Remember a short QR / campaign code (e.g. ?src=qr-health) for this tab only.
const params = new URLSearchParams(location.search);
const src = (params.get('src') || '').replace(/[^a-z0-9-]/gi, '').slice(0, 40);
try { if (src) sessionStorage.setItem('ru-src', src); } catch { /* storage unavailable */ }
const storedSrc = (() => { try { return sessionStorage.getItem('ru-src') || ''; } catch { return ''; } })();

document.querySelectorAll<HTMLFormElement>('[data-lead-form]').forEach((form) => {
  const type = form.dataset.leadForm as 'assessment' | 'team';
  const msg: Msg = JSON.parse(form.dataset.msg || '{}');
  const email = form.dataset.email || '';
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const errsum = form.querySelector<HTMLElement>('[data-errsum]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const ts = form.querySelector<HTMLInputElement>('[data-ts]')!;
  ts.value = String(Date.now());
  form.querySelector<HTMLInputElement>('[data-source]')!.value = storedSrc;
  form.querySelector<HTMLInputElement>('[data-page]')!.value = location.pathname;

  // ?as=investor preselects the visitor type in the team form
  if (type === 'team') {
    const as = params.get('as');
    const map: Record<string, number> = { investor: 0, partner: 1, owner: 2 };
    if (as && as in map) form.querySelector<HTMLInputElement>(`input[name="visitor_type"][value="${map[as]}"]`)?.click();
  }

  const steps = [...form.querySelectorAll<HTMLElement>('[data-step]')];
  const prev = form.querySelector<HTMLButtonElement>('[data-prev]');
  const next = form.querySelector<HTMLButtonElement>('[data-next]');
  let current = 1;

  /* -------- exclusive and max options -------- */
  form.querySelectorAll<HTMLElement>('[data-group]').forEach((g) => {
    const max = Number(g.dataset.max) || 0;
    const excl = (g.dataset.exclusive || '').split(',').filter(Boolean).map(Number);
    const boxes = [...g.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
    boxes.forEach((b) => b.addEventListener('change', () => {
      const v = Number(b.value);
      if (b.checked && excl.includes(v)) boxes.forEach((o) => { if (o !== b) o.checked = false; });
      else if (b.checked && excl.length) boxes.forEach((o) => { if (excl.includes(Number(o.value))) o.checked = false; });
      if (max) {
        const n = boxes.filter((o) => o.checked).length;
        boxes.forEach((o) => { o.disabled = !o.checked && n >= max; o.closest('.opt-chip')?.classList.toggle('is-disabled', o.disabled); });
      }
    }));
  });

  /* -------- validation -------- */
  const setErr = (name: string, text: string) => {
    const p = form.querySelector<HTMLElement>(`[data-err-for="${name}"]`);
    if (p) p.textContent = text;
    const el = form.querySelector<HTMLElement>(`[name="${name}"]`);
    const grp = form.querySelector<HTMLElement>(`[data-group="${name}"]`);
    if (grp) grp.toggleAttribute('data-invalid', Boolean(text));
    else if (el) {
      el.setAttribute('aria-invalid', text ? 'true' : 'false');
      if (p) { p.id ||= `err-${type}-${name}`; const ids = new Set((el.getAttribute('aria-describedby') || '').split(' ').filter(Boolean)); text ? ids.add(p.id) : ids.delete(p.id); el.setAttribute('aria-describedby', [...ids].join(' ')); }
    }
  };
  const val = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value.trim() ?? '';
  const checked = (n: string) => [...form.querySelectorAll<HTMLInputElement>(`input[name="${n}"]:checked`)].map((i) => Number(i.value));

  function rulesFor(scope: HTMLElement | HTMLFormElement): Record<string, string> {
    const e: Record<string, string> = {};
    const has = (n: string) => Boolean(scope.querySelector(`[name="${n}"]`));
    const text = (n: string, min = 1) => { if (has(n) && val(n).length < min) e[n] = msg.required; };
    if (type === 'assessment') {
      text('first_name'); text('last_name'); text('organization', 2); text('job_title', 2);
      if (has('email') && !EMAIL_RE.test(val('email'))) e.email = msg.email;
      if (has('country') && !val('country')) e.country = msg.chooseOne;
      if (has('phone') && val('phone') && !/^[+0-9 ().-]{6,40}$/.test(val('phone'))) e.phone = msg.required;
      for (const g of ['q1', 'q3', 'q4', 'q5']) if (has(g) && !checked(g).length) e[g] = msg.chooseAtLeast;
      for (const g of ['q2', 'q6']) if (has(g) && !checked(g).length) e[g] = msg.chooseOne;
      if (has('q3') && checked('q3').length > 2) e.q3 = msg.maxTwo;
      if (has('q1') && checked('q1').includes(6) && !val('q1_other')) e.q1_other = msg.other;
      if (has('q3') && checked('q3').includes(6) && !val('q3_other')) e.q3_other = msg.other;
    } else {
      text('full_name', 2); text('organization', 2);
      if (!EMAIL_RE.test(val('email'))) e.email = msg.email;
      if (!checked('visitor_type').length) e.visitor_type = msg.chooseOne;
      if (!checked('intent').length) e.intent = msg.chooseOne;
    }
    if (has('consent') && !(form.elements.namedItem('consent') as HTMLInputElement).checked) e.consent = msg.consent;
    return e;
  }

  function show(errors: Record<string, string>, scope: HTMLElement | HTMLFormElement) {
    scope.querySelectorAll<HTMLElement>('[data-err-for]').forEach((p) => setErr(p.dataset.errFor!, ''));
    Object.entries(errors).forEach(([k, v]) => setErr(k, v));
    const keys = Object.keys(errors);
    if (!keys.length) { errsum.hidden = true; errsum.textContent = ''; return true; }
    const labelOf = (k: string) => {
      const grp = form.querySelector(`[data-group="${k}"] > legend`);
      const lab = form.querySelector(`label[for="${(form.elements.namedItem(k) as HTMLElement | null)?.id}"]`);
      return ((grp?.firstChild?.textContent || lab?.textContent || k) as string).replace('*', '').trim();
    };
    errsum.hidden = false;
    errsum.innerHTML = '';
    const p = document.createElement('p'); p.textContent = msg.checkAnswers; errsum.append(p);
    const ul = document.createElement('ul');
    keys.forEach((k) => { const li = document.createElement('li'); li.textContent = labelOf(k); ul.append(li); });
    errsum.append(ul);
    const first = form.querySelector<HTMLElement>(`[data-group="${keys[0]}"] input, [name="${keys[0]}"]`);
    first?.focus({ preventScroll: false });
    return false;
  }

  /* -------- steps -------- */
  /** Shows step n. `move` is false on page load: no focus change and no scrolling until the visitor acts. */
  function goTo(n: number, move = true) {
    current = n;
    steps.forEach((s) => (s.hidden = Number(s.dataset.step) !== n));
    if (prev) prev.hidden = n === 1;
    if (next) next.hidden = n === steps.length;
    submit.hidden = n !== steps.length;
    const stepof = form.querySelector<HTMLElement>('[data-stepof]');
    if (stepof) stepof.textContent = `${msg.stepOf[n - 1]} · ${msg.steps[n - 1]}`;
    form.querySelector<HTMLElement>('[data-bar]')?.style.setProperty('--p', String(n / steps.length));
    form.querySelectorAll<HTMLElement>('[data-stepname]').forEach((li) => {
      li.classList.toggle('is-current', Number(li.dataset.stepname) === n);
      li.classList.toggle('is-done', Number(li.dataset.stepname) < n);
    });
    if (n === steps.length) buildReview();
    errsum.hidden = true;
    if (!move) return;
    const legend = steps[n - 1].querySelector<HTMLElement>('legend');
    if (legend) { legend.tabIndex = -1; legend.focus({ preventScroll: true }); }
    // Bring the form back into view only if its top has scrolled out of sight.
    const top = form.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  function answersText(): [string, string][] {
    const rows: [string, string][] = [];
    form.querySelectorAll<HTMLElement>('[data-step]:not([data-step="4"])').forEach((s) => {
      s.querySelectorAll<HTMLElement>('.field input, .field select, .field textarea, [data-group]').forEach((el) => {
        if (el.matches('[data-group]')) {
          const q = (el.querySelector('legend')?.firstChild?.textContent || '').trim();
          const labels = [...el.querySelectorAll<HTMLInputElement>('input:checked')].map((i) => i.closest('label')?.textContent?.trim() || '');
          const other = el.querySelector<HTMLInputElement>('.lead__other input')?.value.trim();
          rows.push([q, (labels.join(' · ') || msg.none) + (other ? ` (${other})` : '')]);
        } else if (!el.closest('[data-group]')) {
          const f = el as HTMLInputElement | HTMLSelectElement;
          const label = (form.querySelector(`label[for="${f.id}"]`)?.firstChild?.textContent || f.name).trim();
          const shown = f instanceof HTMLSelectElement ? f.selectedOptions[0]?.textContent || '' : f.value.trim();
          rows.push([label, f.value.trim() ? shown : msg.none]);
        }
      });
    });
    return rows;
  }
  function buildReview() {
    const dl = form.querySelector<HTMLElement>('[data-review]');
    if (!dl) return;
    dl.innerHTML = '';
    answersText().forEach(([k, v]) => { const dt = document.createElement('dt'); dt.textContent = k; const dd = document.createElement('dd'); dd.textContent = v; dl.append(dt, dd); });
  }

  if (steps.length) {
    next?.addEventListener('click', () => { if (show(rulesFor(steps[current - 1]), steps[current - 1])) goTo(current + 1); });
    prev?.addEventListener('click', () => goTo(current - 1));
    goTo(1, false);
    // Do not move focus on first paint
    (document.activeElement as HTMLElement | null)?.blur?.();
  }

  /* -------- submission -------- */
  function setStatus(kind: 'ok' | 'warn' | 'error' | 'info', text: string, mailto = false) {
    status.hidden = false;
    status.dataset.kind = kind;
    status.innerHTML = '';
    const p = document.createElement('p'); p.textContent = text; status.append(p);
    if (mailto && email) {
      const subject = type === 'assessment' ? msg.mailSubjectAssess : msg.mailSubjectTeam;
      const body = type === 'assessment'
        ? answersText().map(([k, v]) => `${k}: ${v}`).join('\n')
        : ['full_name', 'organization', 'email'].map((n) => val(n)).join('\n') + '\n\n' + val('message');
      const a = document.createElement('a');
      a.className = 'btn btn--ghost';
      a.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0, 1800))}`;
      a.textContent = `${msg.notConfiguredCta} (${email})`;
      status.append(a);
    }
    status.focus?.();
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (!show(rulesFor(form), form)) return;
    if (!navigator.onLine) { setStatus('warn', msg.offline, true); return; }
    submit.disabled = true;
    const label = submit.textContent;
    submit.textContent = msg.sending;
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        form.querySelectorAll<HTMLElement>('[data-step], .lead__grid, .lead__q, .field, .check, .lead__nav, .lead__progress, .lead__after').forEach((el) => (el.hidden = true));
        setStatus('ok', msg.success);
        return;
      }
      if (data.code === 'not_configured') setStatus('info', msg.notConfigured, true);
      else if (data.code === 'spam') setStatus('error', msg.spam);
      else if (data.code === 'invalid' && data.fields) { const e: Record<string, string> = {}; Object.keys(data.fields).forEach((k) => (e[k] = msg.required)); show(e, form); }
      else setStatus('error', msg.error, true);
    } catch {
      setStatus(navigator.onLine ? 'error' : 'warn', navigator.onLine ? msg.error : msg.offline, true);
    } finally {
      submit.disabled = false;
      submit.textContent = label;
    }
  });
});
export {};

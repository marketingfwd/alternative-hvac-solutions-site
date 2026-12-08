// Cloudflare Pages Function: receives the estimate form and forwards it to a
// GoHighLevel inbound webhook, then redirects to /thank-you/ (the conversion URL).
// Set GHL_WEBHOOK_URL in Cloudflare Pages > Settings > Variables and Secrets.

const NEEDS = {
  install: 'New HVAC Installation',
  repair: 'HVAC Repair',
  maintenance: 'Routine / Seasonal Maintenance',
  other: 'Something else',
};

const page = (status, title, body) =>
  new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><body style="font-family:system-ui,sans-serif;max-width:560px;margin:15vh auto;padding:0 24px;color:#212529"><h1 style="color:#1B3B70">${title}</h1><p>${body}</p><p><a href="/request-hvac-estimate/">Back to the form</a></p></body>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8' } },
  );

const clean = (v, max = 300) => String(v ?? '').trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return page(400, 'We could not read that request', 'Please go back and try again, or call (650) 322-4328.');
  }
  const thanks = new URL('/thank-you/', request.url).toString();

  // Honeypot: bots fill this hidden field. Pretend success, send nothing.
  if (clean(form.get('company_website'))) return Response.redirect(thanks, 303);

  const need = clean(form.get('need'), 20);
  const name = clean(form.get('name'), 120);
  const phone = clean(form.get('phone'), 40);
  const email = clean(form.get('email'), 200);
  const zip = clean(form.get('zip'), 10);
  if (!NEEDS[need] || !name || phone.replace(/\D/g, '').length < 10 || !/^\S+@\S+\.\S+$/.test(email) || !/^\d{5}$/.test(zip)) {
    return page(422, 'Please check your details', 'We need your name, a 10-digit phone number, an email address and a 5-digit ZIP code. Or call (650) 322-4328.');
  }

  let attribution = {};
  try { attribution = JSON.parse(clean(form.get('attribution'), 2000) || '{}'); } catch {}

  const [first_name, ...rest] = name.split(/\s+/);
  const payload = {
    source: 'Website estimate form',
    form_context: clean(form.get('form_context'), 60),
    need: NEEDS[need],
    repair_issue: need === 'repair' ? clean(form.get('repair_issue'), 60) : '',
    note: need === 'other' ? clean(form.get('note'), 600) : '',
    full_name: name,
    first_name,
    last_name: rest.join(' '),
    phone,
    email,
    postal_code: zip,
    sms_consent: form.get('sms_consent') === 'yes',
    page_url: clean(form.get('page_url'), 500),
    ...attribution,
    submitted_at: new Date().toISOString(),
  };

  if (!env.GHL_WEBHOOK_URL) {
    console.error('GHL_WEBHOOK_URL is not set; lead was not delivered', JSON.stringify(payload));
    return page(503, 'We could not send your request', 'Our form is being set up. Please call (650) 322-4328 and we will help you right away.');
  }

  const res = await fetch(env.GHL_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch((err) => ({ ok: false, status: 0, err }));
  if (!res.ok) {
    console.error('GHL webhook failed', res.status, JSON.stringify(payload));
    return page(502, 'We could not send your request', 'Something went wrong on our side. Please call (650) 322-4328 and we will help you right away.');
  }
  return Response.redirect(thanks, 303);
}

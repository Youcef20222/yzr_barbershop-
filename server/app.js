const SALON = 'YZR Barbershop31';
const TIME_ZONE = 'America/Moncton';
const SLOT_MINUTES = 30;
const services = [
  { id: 'fade', fr: 'Dégradé', en: 'Fade haircut', price: 3000, category: 'cuts' },
  { id: 'fade-beard', fr: 'Dégradé et barbe', en: 'Fade & beard', price: 4000, category: 'cuts' },
  { id: 'classic', fr: 'Coupe classique', en: 'Classic haircut', price: 2500, category: 'cuts' },
  { id: 'styling', fr: 'Brushing et lissage', en: 'Blow-dry & straightening', price: 2000, category: 'care' },
  { id: 'protein', fr: 'Soin protéiné', en: 'Protein treatment', price: 7000, category: 'care' },
  { id: 'protein-combo', fr: 'Soin protéiné, dégradé et barbe', en: 'Protein treatment, fade & beard', price: 10000, category: 'care' }
];

const defaultHours = (day) => day === 1 ? { opens: 0, closes: 0 } : { opens: 510, closes: 1080 };
const dayFormatter = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const encoder = new TextEncoder();
const noCache = { 'Cache-Control': 'no-store' };
const securityHeaders = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; object-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'self'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN'
};

class AppError extends Error {
  constructor(status, code) { super(code); this.status = status; }
}
const fail = (status, code) => { throw new AppError(status, code); };
const json = (data, status = 200, headers = {}) => Response.json(data, { status, headers: { ...noCache, ...securityHeaders, ...headers } });
const query = (env, sql, ...args) => args.length ? env.DB.prepare(sql).bind(...args) : env.DB.prepare(sql);
const nowSeconds = () => Math.floor(Date.now() / 1000);
const changed = (result) => Number(result.meta.changes) === 1;

function localNow() {
  const p = Object.fromEntries(dayFormatter.formatToParts().map(({ type, value }) => [type, value]));
  return { date: [p.year, p.month, p.day].join('-'), minute: Number(p.hour) * 60 + Number(p.minute) };
}

function dateValue(day) {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) fail(400, 'invalidDate');
  const date = new Date(day + 'T12:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== day) fail(400, 'invalidDate');
  return date;
}

function validateDate(day, local = localNow()) {
  const date = dateValue(day);
  const last = dateValue(local.date);
  last.setUTCDate(last.getUTCDate() + 60);
  if (day < local.date) fail(400, 'datePast');
  if (date > last) fail(400, 'dateTooFar');
  return date;
}

function validateSlot(day, minute) {
  const local = localNow();
  validateDate(day, local);
  if (!Number.isInteger(minute) || minute < 0 || minute > 1410 || minute % SLOT_MINUTES) fail(400, 'invalidTime');
  if (day === local.date && minute <= local.minute) fail(409, 'timePast');
}

async function body(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) fail(415, 'invalidRequest');
  const buffer = await request.arrayBuffer();
  if (buffer.byteLength > 8192) fail(413, 'invalidRequest');
  try {
    const value = JSON.parse(new TextDecoder().decode(buffer));
    if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  } catch {}
  fail(400, 'invalidRequest');
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function demoEmailRecipient(env) {
  const email = env.DEMO_EMAIL_RECIPIENT?.trim();
  return env.DEMO_MODE === '1' && env.RESEND_API_KEY && env.MAIL_FROM
    && email && email.length <= 160 && emailPattern.test(email) ? email : '';
}

function config(env) {
  const demo = env.DEMO_MODE === '1';
  const payment = ['none', 'optional', 'deposit', 'required'].includes(env.PAYMENT_MODE) ? env.PAYMENT_MODE : 'none';
  const origin = env.PUBLIC_ORIGIN || '';
  const deposit = Number(env.DEPOSIT_CENTS);
  const httpsOrigin = /^https:\/\/[^/]+$/.test(origin);
  const online = !demo && httpsOrigin && Boolean(env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET)
    && (payment !== 'deposit' || (Number.isInteger(deposit) && deposit >= 50));
  const channels = demo ? ['email', 'sms'] : [
    ...(env.RESEND_API_KEY && env.MAIL_FROM ? ['email'] : []),
    ...(env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN && env.TWILIO_MESSAGING_SERVICE_SID ? ['sms'] : [])
  ];
  let disabledReason;
  if (!demo) {
    if (env.BOOKINGS_ENABLED !== '1') disabledReason = 'bookingsClosed';
    else if (!httpsOrigin) disabledReason = 'bookingsSetup';
    else if (!channels.length) disabledReason = 'confirmationSetup';
    else if (payment !== 'none' && !online) disabledReason = 'paymentUnavailable';
  }
  return {
    demo, demoEmail: Boolean(demoEmailRecipient(env)), payment, online, channels, deposit: payment === 'deposit' && online ? deposit : 0,
    enabled: !disabledReason, disabledReason
  };
}

async function weeklyHours(env) {
  const { results } = await query(env, "SELECT * FROM availability WHERE length(day_key) = 1").all();
  return [1, 2, 3, 4, 5, 6, 0].map((day) => results.find(({ day_key }) => day_key === String(day))
    || { day_key: String(day), ...defaultHours(day) });
}

async function publicConfig(env) {
  const c = config(env);
  const local = localNow();
  const today = local.date;
  const week = await weeklyHours(env);
  const suggested = dateValue(today);
  for (let offset = 0; offset < 7; offset++) {
    const hours = week.find(({ day_key }) => Number(day_key) === suggested.getUTCDay());
    if (hours.closes > hours.opens && (offset || hours.closes - SLOT_MINUTES > local.minute)) break;
    suggested.setUTCDate(suggested.getUTCDate() + 1);
  }
  const last = dateValue(today);
  last.setUTCDate(last.getUTCDate() + 60);
  return {
    ...c, services, duration: SLOT_MINUTES, today, maxDay: last.toISOString().slice(0, 10),
    week, suggestedDay: suggested.toISOString().slice(0, 10), address: env.SITE_ADDRESS || '338 Kendra St, Moncton, NB', phone: /^\+?[\d .()-]{7,25}$/.test(env.SITE_PHONE || '') ? env.SITE_PHONE : '',
    profile: 'https://stumpycards.com/yzrbarber',
    instagram: /^https:\/\/(?:www\.)?instagram\.com\/[a-z0-9_.]+\/?$/i.test(env.SITE_INSTAGRAM || '') ? env.SITE_INSTAGRAM : ''
  };
}

const bounds = `WITH h AS (
  SELECT COALESCE(
    (SELECT opens FROM availability WHERE day_key = ?1),
    (SELECT opens FROM availability WHERE day_key = strftime('%w', ?1)),
    CASE strftime('%w', ?1) WHEN '1' THEN 0 ELSE 510 END
  ) AS opens, COALESCE(
    (SELECT closes FROM availability WHERE day_key = ?1),
    (SELECT closes FROM availability WHERE day_key = strftime('%w', ?1)),
    CASE strftime('%w', ?1) WHEN '1' THEN 0 ELSE 1080 END
  ) AS closes
)`;

function hoursFor(env, day) {
  return query(env, bounds + ' SELECT * FROM h', day).first();
}

async function unavailableSlot(env, day, minute) {
  const hours = await hoursFor(env, day);
  if (hours.opens === hours.closes) fail(409, 'closed');
  if (minute < hours.opens || minute + SLOT_MINUTES > hours.closes) fail(409, 'outsideHours');
  fail(409, 'slotChanged');
}

async function slots(env, day) {
  const current = localNow();
  validateDate(day, current);
  const [hours, existing] = await Promise.all([
    hoursFor(env, day),
    query(env, "SELECT minute FROM bookings WHERE service_date = ? AND status IN ('pending', 'confirmed')", day).all()
  ]);
  const occupied = new Set(existing.results.map(({ minute }) => minute));
  const available = [];
  for (let minute = hours.opens; minute + SLOT_MINUTES <= hours.closes; minute += SLOT_MINUTES) {
    if (!occupied.has(minute) && (day > current.date || minute > current.minute)) available.push(minute);
  }
  return { available, closed: hours.opens === hours.closes };
}

function customer(data, enabledChannels) {
  const service = services.find(({ id }) => id === data.service);
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  if (!service) fail(400, 'invalidService');
  if (name.length < 2 || name.length > 100 || /[\x00-\x1F]/.test(name)) fail(400, 'invalidName');
  if (!enabledChannels.includes(data.channel)) fail(400, 'invalidChannel');
  const contactError = data.channel === 'email' ? 'invalidEmail' : 'invalidPhone';
  if (typeof data.contact !== 'string' || data.contact.length > 160) fail(400, contactError);
  let contact = data.contact.trim();
  if (data.channel === 'email') {
    if (!emailPattern.test(contact)) fail(400, contactError);
  } else {
    if (!/^\+?[\d(). -]+$/.test(contact)) fail(400, contactError);
    contact = contact.replace(/[(). -]/g, '');
    if (/^\d{10}$/.test(contact)) contact = '+1' + contact;
    if (/^1\d{10}$/.test(contact)) contact = '+' + contact;
    if (!/^\+[1-9]\d{7,14}$/.test(contact)) fail(400, contactError);
  }
  return { service, name, contact, channel: data.channel, lang: data.lang === 'en' ? 'en' : 'fr' };
}

async function rateLimit(env, scope, source, max, window) {
  const now = nowSeconds();
  const key = await digest(scope + '|' + source);
  if (Math.random() < 0.02) await query(env, 'DELETE FROM rate_limits WHERE expires <= ?', now).run();
  const result = await query(env, `INSERT INTO rate_limits VALUES(?, 1, ?)
    ON CONFLICT(k) DO UPDATE SET n = CASE WHEN expires <= ? THEN 1 ELSE n + 1 END,
    expires = CASE WHEN expires <= ? THEN excluded.expires ELSE expires END RETURNING n`, key, now + window, now, now).first();
  if (result.n > max) fail(429, 'slowDown');
}

function source(request) { return request.headers.get('cf-connecting-ip') || request.headers.get('x-local-peer') || 'unknown'; }

async function createBooking(env, data, manual) {
  const c = config(env);
  if (!manual && !c.enabled) fail(503, c.disabledReason);
  if (!manual && data.website) fail(400, 'invalidRequest');
  validateSlot(data.date, data.minute);
  const person = customer(data, manual ? ['email', 'sms'] : c.channels);
  const demoRecipient = demoEmailRecipient(env);
  if (person.channel === 'email' && demoRecipient && person.contact.toLowerCase() !== demoRecipient.toLowerCase()) {
    fail(400, 'demoEmailAddress');
  }
  const id = crypto.randomUUID();
  const paymentDue = manual || !c.online || c.payment === 'none' ? 0
    : c.payment === 'deposit' ? Math.min(c.deposit, person.service.price) : person.service.price;
  try {
    const result = await query(env, bounds + `
      INSERT INTO bookings
      (service_date, minute, id, service, price, name, channel, contact, lang, status, payment_due, created_at)
      SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12 FROM h
      WHERE ?2 >= opens AND ?2 + 30 <= closes`, data.date, data.minute, id, person.service.id, person.service.price,
    person.name, person.channel, person.contact, person.lang, manual ? 'confirmed' : 'pending', paymentDue, nowSeconds()).run();
    if (!changed(result)) await unavailableSlot(env, data.date, data.minute);
  } catch (error) {
    if (String(error).includes('UNIQUE constraint failed: bookings.service_date')) fail(409, 'slotTaken');
    throw error;
  }
  return id;
}

async function getBooking(env, id) {
  const booking = await query(env, 'SELECT * FROM bookings WHERE id = ?', id).first();
  if (!booking) fail(404, 'notFound');
  return booking;
}

function clientBooking(row) {
  return {
    service: row.service, date: row.service_date, minute: row.minute, status: row.status,
    price: row.price, paid: row.paid, paymentDue: row.payment_due, reason: row.decision_reason
  };
}

function dateLabel(row, lang) {
  const date = dateValue(row.service_date);
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-CA' : 'fr-CA', { dateStyle: 'full', timeZone: 'UTC' }).format(date);
}

function hourLabel(minute) {
  return [Math.floor(minute / 60), minute % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

function message(row, origin) {
  const en = row.lang === 'en';
  const service = services.find(({ id }) => id === row.service)?.[row.lang] || SALON;
  const subjects = en
    ? { confirmed: 'Appointment confirmed', declined: 'Appointment request declined', cancelled: 'Appointment cancelled' }
    : { confirmed: 'Rendez-vous confirmé', declined: 'Demande de rendez-vous refusée', cancelled: 'Rendez-vous annulé' };
  const subject = subjects[row.status];
  const when = [service, dateLabel(row, row.lang), hourLabel(row.minute)].join(' · ');
  const reason = row.decision_reason ? '\n' + (en ? 'Reason: ' : 'Motif : ') + row.decision_reason : '';
  return { subject: SALON + ' — ' + subject, text: SALON + '\n' + subject + '\n' + when + reason + '\n' + origin + '/suivi/' + row.id };
}

async function sendEmail(env, to, content, key) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST', signal: AbortSignal.timeout(8000),
    headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [to], ...content })
  });
  if (!response.ok) console.warn('Resend HTTP status:', response.status);
  return response;
}

async function notify(env, row, origin) {
  const c = config(env);
  if (row.status === 'pending') fail(409, 'invalidAction');
  const stamp = nowSeconds();
  const state = await query(env, `UPDATE bookings SET notification_state = 'sending', notification_started = ?
    WHERE id = ? AND version = ? AND notified_version <> version
    AND (notification_state <> 'sending' OR notification_started < ?)`, stamp, row.id, row.version, stamp - 90).run();
  if (!changed(state)) return;
  let result = 'unconfigured';
  const demoRecipient = demoEmailRecipient(env);
  const demoDelivery = demoRecipient && row.channel === 'email' && row.contact.toLowerCase() === demoRecipient.toLowerCase();
  try {
    if (c.demo && !demoDelivery) {
      result = 'simulated';
    } else if (c.channels.includes(row.channel)) {
      const content = message(row, origin);
      let response;
      if (row.channel === 'email') {
        if (demoDelivery) content.subject = '[Démo] ' + content.subject;
        response = await sendEmail(env, demoDelivery ? demoRecipient : row.contact, content, row.id + '/' + row.version);
      } else {
        response = await fetch('https://api.twilio.com/2010-04-01/Accounts/' + encodeURIComponent(env.TWILIO_ACCOUNT_SID) + '/Messages.json', {
          method: 'POST', signal: AbortSignal.timeout(8000),
          headers: { Authorization: 'Basic ' + btoa(env.TWILIO_ACCOUNT_SID + ':' + env.TWILIO_AUTH_TOKEN) },
          body: new URLSearchParams({ To: row.contact, MessagingServiceSid: env.TWILIO_MESSAGING_SERVICE_SID, Body: content.text })
        });
      }
      result = response.ok ? 'accepted' : 'failed';
    }
  } catch { result = 'failed'; }
  await query(env, `UPDATE bookings SET notification_state = ?,
    notified_version = CASE WHEN ? IN ('simulated', 'accepted') THEN version ELSE notified_version END
    WHERE id = ? AND version = ? AND notification_started = ?`, result, result, row.id, row.version, stamp).run();
}

async function stripe(env, path, fields, key) {
  if (!env.STRIPE_SECRET_KEY) fail(503, 'paymentUnavailable');
  const headers = { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY };
  if (key) headers['Idempotency-Key'] = key;
  let response;
  try {
    response = await fetch('https://api.stripe.com/v1/' + path, {
      headers, signal: AbortSignal.timeout(9000),
      ...(fields ? { method: 'POST', body: new URLSearchParams(fields) } : {})
    });
  } catch { fail(502, 'paymentUnavailable'); }
  if (!response.ok) fail(502, 'paymentUnavailable');
  return response.json();
}

async function recordPayment(env, session) {
  const id = session.metadata?.booking_id;
  if (!id || session.payment_status !== 'paid' || session.currency !== 'cad' || !Number.isInteger(session.amount_total)) return;
  await query(env, 'UPDATE bookings SET paid = ? WHERE id = ? AND stripe_session = ? AND payment_due = ? AND paid = 0',
    session.amount_total, id, session.id, session.amount_total).run();
}

async function checkout(env, id) {
  const c = config(env);
  if (!c.online) fail(503, 'paymentUnavailable');
  let row = await getBooking(env, id);
  if (row.status !== 'confirmed' || !row.payment_due || row.paid) fail(409, 'invalidAction');
  validateSlot(row.service_date, row.minute);
  if (row.stripe_session) {
    const session = await stripe(env, 'checkout/sessions/' + row.stripe_session);
    await recordPayment(env, session);
    if (session.status === 'open' && session.url?.startsWith('https://checkout.stripe.com/')) return session.url;
    if (session.status !== 'expired') fail(409, 'invalidAction');
    await query(env, 'UPDATE bookings SET stripe_session = NULL, stripe_attempt = stripe_attempt + 1 WHERE id = ? AND stripe_session = ? AND paid = 0', id, row.stripe_session).run();
    row = await getBooking(env, id);
    if (row.stripe_session || row.paid || row.status !== 'confirmed') fail(409, 'invalidAction');
  }
  const label = services.find(({ id: serviceId }) => serviceId === row.service)[row.lang];
  const origin = env.PUBLIC_ORIGIN;
  const session = await stripe(env, 'checkout/sessions', {
    mode: 'payment',
    'payment_method_types[0]': 'card',
    success_url: origin + '/suivi/' + id + '?paid=1',
    cancel_url: origin + '/suivi/' + id,
    'metadata[booking_id]': id,
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'cad',
    'line_items[0][price_data][unit_amount]': String(row.payment_due),
    'line_items[0][price_data][product_data][name]': SALON + ' — ' + label
  }, 'booking/' + id + '/' + row.stripe_attempt);
  const saved = await query(env, `UPDATE bookings SET stripe_session = ? WHERE id = ? AND status = 'confirmed'
    AND stripe_attempt = ? AND (stripe_session IS NULL OR stripe_session = ?)`, session.id, id, row.stripe_attempt, session.id).run();
  if (!changed(saved) && (await getBooking(env, id)).stripe_session !== session.id) {
    try { await stripe(env, 'checkout/sessions/' + session.id + '/expire', {}); } catch {}
    fail(409, 'invalidAction');
  }
  if (!session.url || !session.url.startsWith('https://checkout.stripe.com/')) fail(502, 'paymentUnavailable');
  return session.url;
}

async function stripeWebhook(env, request) {
  if (!env.STRIPE_WEBHOOK_SECRET) fail(503, 'paymentUnavailable');
  const raw = await request.text();
  if (raw.length > 64_000) fail(413, 'invalidRequest');
  const pairs = (request.headers.get('Stripe-Signature') || '').split(',').map((value) => value.trim().split('='));
  const timestamp = pairs.find(([key]) => key === 't')?.[1];
  if (!/^\d{10}$/.test(timestamp || '') || Math.abs(nowSeconds() - Number(timestamp)) > 300) fail(400, 'invalidRequest');
  const key = await crypto.subtle.importKey('raw', encoder.encode(env.STRIPE_WEBHOOK_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  const payload = encoder.encode(timestamp + '.' + raw);
  let verified = false;
  for (const [type, hex] of pairs) {
    if (type !== 'v1' || !/^[\da-f]{64}$/i.test(hex || '')) continue;
    const bytes = Uint8Array.from(hex.match(/../g), (value) => parseInt(value, 16));
    if (await crypto.subtle.verify('HMAC', key, bytes, payload)) { verified = true; break; }
  }
  if (!verified) fail(400, 'invalidRequest');
  let event;
  try { event = JSON.parse(raw); } catch { fail(400, 'invalidRequest'); }
  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    await recordPayment(env, event.data.object);
  }
  return json({ received: true });
}

async function digest(value) {
  const bytes = await crypto.subtle.digest('SHA-256', encoder.encode(value));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('');
}
const sessionToken = (request) => /(?:^|;\s*)__Host-yzr=([0-9a-f-]{73})(?:;|$)/.exec(request.headers.get('Cookie') || '')?.[1];

const verificationWindow = 600;
const maxCodeAttempts = 5;

function ownerLoginConfigured(env) {
  if (!env.OWNER_PASSCODE || env.OWNER_PASSCODE.length < 32) return false;
  return env.DEMO_MODE === '1'
    ? Boolean(demoEmailRecipient(env) || typeof env.SHOW_DEMO_CODE === 'function')
    : Boolean(env.OWNER_EMAIL && env.RESEND_API_KEY && env.MAIL_FROM);
}

async function isOwner(request, env) {
  if (!ownerLoginConfigured(env)) return false;
  const token = sessionToken(request);
  return token ? Boolean(await query(env, 'SELECT 1 FROM sessions WHERE digest = ? AND expires > ? AND verified = 1',
    await digest(token), nowSeconds()).first()) : false;
}

function equalDigest(a, b) {
  let mismatch = 0;
  for (let index = 0; index < a.length; index++) mismatch |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return mismatch === 0;
}

async function verificationDigest(passcode, id, code) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(passcode), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = await crypto.subtle.sign('HMAC', key, encoder.encode(id + '/' + code));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function newVerificationCode() {
  const random = new Uint32Array(1);
  const limit = Math.floor(2 ** 32 / 1000000) * 1000000;
  do { crypto.getRandomValues(random); } while (random[0] >= limit);
  return String(random[0] % 1000000).padStart(6, '0');
}

async function login(request, env) {
  if (!ownerLoginConfigured(env)) fail(503, 'ownerVerificationSetup');
  await rateLimit(env, 'login', source(request), 7, 900);
  const { passcode, lang } = await body(request);
  if (typeof passcode !== 'string' || passcode.length > 300) fail(401, 'invalidLogin');
  const [supplied, expected] = await Promise.all([digest(passcode), digest(env.OWNER_PASSCODE)]);
  if (!equalDigest(supplied, expected)) fail(401, 'invalidLogin');
  await rateLimit(env, 'owner-verification-delivery', 'owner', 5, 900);

  const id = crypto.randomUUID();
  const code = newVerificationCode();
  const now = nowSeconds();
  await query(env, 'DELETE FROM owner_challenges WHERE expires <= ?', now).run();
  await query(env, 'INSERT INTO owner_challenges(id, digest, expires) VALUES (?, ?, ?)',
    id, await verificationDigest(env.OWNER_PASSCODE, id, code), now + verificationWindow).run();

  const demo = env.DEMO_MODE === '1';
  const address = demo ? demoEmailRecipient(env) : env.OWNER_EMAIL;
  try {
    if (address) {
      const en = lang === 'en';
      const message = en ? 'Your one-time verification code' : 'Votre code de vérification à usage unique';
      const ttl = en ? 'This code expires in 10 minutes.' : 'Ce code expire dans 10 minutes.';
      const subject = (demo ? '[Démo] ' : '') + SALON + ' — ' + message;
      const response = await sendEmail(env, address, { subject,
        text: message + '\n' + code + '\n' + ttl }, 'owner/' + id);
      if (!response.ok) fail(502, 'verificationDeliveryFailed');
    } else {
      env.SHOW_DEMO_CODE(code);
    }
  } catch {
    await query(env, 'DELETE FROM owner_challenges WHERE id = ?', id).run();
    fail(502, 'verificationDeliveryFailed');
  }
  return json({ challenge: id, delivery: address ? 'email' : 'terminal' });
}

async function verifyOwner(request, env) {
  if (!ownerLoginConfigured(env)) fail(503, 'ownerVerificationSetup');
  await rateLimit(env, 'verify', source(request), 20, verificationWindow);
  const { challenge, code } = await body(request);
  if (typeof challenge !== 'string' || !/^[0-9a-f-]{36}$/.test(challenge)) fail(400, 'verificationExpired');
  if (typeof code !== 'string' || !/^\d{6}$/.test(code)) fail(400, 'verificationFormat');
  const row = await query(env, `UPDATE owner_challenges SET attempts = attempts + 1
    WHERE id = ? AND expires > ? AND attempts < ? RETURNING digest, attempts`,
    challenge, nowSeconds(), maxCodeAttempts).first();
  if (!row) {
    const active = await query(env, 'SELECT 1 FROM owner_challenges WHERE id = ? AND expires > ?', challenge, nowSeconds()).first();
    fail(401, active ? 'verificationAttempts' : 'verificationExpired');
  }
  const supplied = await verificationDigest(env.OWNER_PASSCODE, challenge, code);
  if (!equalDigest(supplied, row.digest)) fail(401, row.attempts === maxCodeAttempts ? 'verificationAttempts' : 'invalidVerification');

  const consumed = await query(env, 'DELETE FROM owner_challenges WHERE id = ? AND expires > ?', challenge, nowSeconds()).run();
  if (!changed(consumed)) fail(401, 'verificationExpired');
  const token = crypto.randomUUID() + '-' + crypto.randomUUID();
  await query(env, 'DELETE FROM sessions WHERE expires <= ?', nowSeconds()).run();
  await query(env, 'INSERT INTO sessions(digest, expires, verified) VALUES (?, ?, 1)', await digest(token), nowSeconds() + 28800).run();
  return json({ owner: true }, 200, { 'Set-Cookie': '__Host-yzr=' + token + '; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=28800' });
}

async function ownerAction(env, id, data, origin) {
  const row = await getBooking(env, id);
  if (row.archived) fail(409, 'invalidAction');
  const action = data.action;
  if (action === 'notify') {
    await notify(env, row, origin);
    return getBooking(env, id);
  }
  if (action === 'archive') {
    if (!['declined', 'cancelled'].includes(row.status)) fail(409, 'invalidAction');
    const result = await query(env, 'UPDATE bookings SET archived = 1 WHERE id = ? AND version = ? AND archived = 0', id, row.version).run();
    if (!changed(result)) fail(409, 'invalidAction');
    return getBooking(env, id);
  }
  if (action === 'move') {
    if (!['pending', 'confirmed'].includes(row.status)) fail(409, 'invalidAction');
    validateSlot(data.date, data.minute);
    try {
      const moved = await query(env, bounds + ` UPDATE bookings SET service_date = ?1, minute = ?2,
        version = version + 1, notification_state = 'none' WHERE id = ?3 AND version = ?4
        AND EXISTS (SELECT 1 FROM h WHERE ?2 >= opens AND ?2 + 30 <= closes)`,
      data.date, data.minute, id, row.version).run();
      if (!changed(moved)) await unavailableSlot(env, data.date, data.minute);
    } catch (error) {
      if (String(error).includes('UNIQUE constraint failed: bookings.service_date')) fail(409, 'slotTaken');
      throw error;
    }
    const moved = await getBooking(env, id);
    if (moved.status === 'confirmed') await notify(env, moved, origin);
    return getBooking(env, id);
  }
  const transitions = {
    approve: { from: 'pending', to: 'confirmed' },
    decline: { from: 'pending', to: 'declined' },
    cancel: { from: 'confirmed', to: 'cancelled' }
  };
  const transition = Object.hasOwn(transitions, action) ? transitions[action] : null;
  if (!transition || transition.from !== row.status) fail(409, 'invalidAction');
  const reason = typeof data.reason === 'string' ? data.reason.trim() : '';
  if (action === 'decline' && (!reason || reason.length > 240)) fail(400, 'declineReasonRequired');
  if (action === 'approve') validateSlot(row.service_date, row.minute);
  if (action === 'cancel' && row.stripe_session && !row.paid) {
    const path = 'checkout/sessions/' + row.stripe_session;
    let session = await stripe(env, path);
    if (session.status === 'open') {
      try { session = await stripe(env, path + '/expire', {}); }
      catch { session = await stripe(env, path); }
    }
    if (session.status === 'open') fail(502, 'paymentUnavailable');
    await recordPayment(env, session);
  }
  const result = await query(env, `UPDATE bookings SET status = ?, version = version + 1, notification_state = 'none', decision_reason = ?
    WHERE id = ? AND version = ? AND stripe_session IS ?`, transition.to, action === 'decline' ? reason : null,
    id, row.version, row.stripe_session).run();
  if (!changed(result)) fail(409, 'invalidAction');
  await notify(env, await getBooking(env, id), origin);
  return getBooking(env, id);
}

async function saveHours(env, data) {
  const { key, opens, closes, reset } = data;
  if (typeof key !== 'string') fail(400, 'invalidDate');
  if (!/^[0-6]$/.test(key)) dateValue(key);
  if (reset === true) {
    await query(env, 'DELETE FROM availability WHERE day_key = ?', key).run();
    return { saved: true };
  }
  if (![opens, closes].every((n) => Number.isInteger(n) && n >= 0 && n <= 1440 && n % 30 === 0)
    || (opens >= closes && !(opens === 0 && closes === 0))) fail(400, 'invalidHours');
  await query(env, 'INSERT INTO availability VALUES (?, ?, ?) ON CONFLICT(day_key) DO UPDATE SET opens=excluded.opens, closes=excluded.closes', key, opens, closes).run();
  return { saved: true };
}

async function api(request, env, url) {
  const path = url.pathname;
  const method = request.method;
  let origin = env.PUBLIC_ORIGIN || url.origin;
  if (method === 'POST' && path === '/api/stripe/webhook') return stripeWebhook(env, request);
  if (!['GET', 'POST'].includes(method)) fail(405, 'invalidRequest');
  if (method === 'POST') {
    const browserOrigin = request.headers.get('Origin');
    const allowed = env.DEMO_MODE === '1' && env.DEMO_ORIGINS
      ? env.DEMO_ORIGINS.includes(browserOrigin) : browserOrigin === origin;
    if (!allowed) fail(403, 'invalidOrigin');
    if (env.DEMO_MODE === '1') origin = browserOrigin;
  }
  if (method === 'GET' && path === '/api/config') return json(await publicConfig(env));
  if (method === 'GET' && path === '/api/slots') return json(await slots(env, url.searchParams.get('date')));
  if (method === 'POST' && path === '/api/bookings') {
    await rateLimit(env, 'booking', source(request), 12, 600);
    const id = await createBooking(env, await body(request), false);
    return json({ id, ...clientBooking(await getBooking(env, id)) }, 201);
  }
  const status = /^\/api\/booking\/([\da-f-]{36})(\/pay)?$/.exec(path);
  if (status && method === 'GET' && !status[2]) {
    let row = await getBooking(env, status[1]);
    if (url.searchParams.has('paid') && row.stripe_session && !row.paid) {
      try {
        await recordPayment(env, await stripe(env, 'checkout/sessions/' + row.stripe_session));
        row = await getBooking(env, status[1]);
      } catch {}
    }
    return json(clientBooking(row));
  }
  if (status && method === 'POST' && status[2]) {
    await rateLimit(env, 'pay', source(request), 18, 600);
    return json({ url: await checkout(env, status[1]) });
  }
  if (path === '/api/owner/session' && method === 'GET') return json({ owner: await isOwner(request, env) });
  if (path === '/api/owner/login' && method === 'POST') return login(request, env);
  if (path === '/api/owner/verify' && method === 'POST') return verifyOwner(request, env);
  if (!path.startsWith('/api/owner/')) fail(404, 'notFound');
  if (!await isOwner(request, env)) fail(401, 'unauthorized');
  if (method === 'POST' && path === '/api/owner/logout') {
    const token = sessionToken(request);
    if (token) await query(env, 'DELETE FROM sessions WHERE digest = ?', await digest(token)).run();
    return json({ owner: false }, 200, { 'Set-Cookie': '__Host-yzr=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0' });
  }
  if (method === 'GET' && path === '/api/owner/data') {
    const [bookings, hours] = await Promise.all([
      query(env, 'SELECT * FROM bookings WHERE archived = 0 ORDER BY service_date, minute, created_at').all(),
      query(env, 'SELECT * FROM availability ORDER BY day_key').all()
    ]);
    const week = Array.from({ length: 7 }, (_, day) => hours.results.find(({ day_key }) => day_key === String(day)) || { day_key: String(day), ...defaultHours(day) });
    return json({ today: localNow().date, bookings: bookings.results, week, exceptions: hours.results.filter(({ day_key }) => day_key.length > 1) });
  }
  if (method === 'POST' && path === '/api/owner/hours') return json(await saveHours(env, await body(request)));
  if (method === 'POST' && path === '/api/owner/bookings') {
    const id = await createBooking(env, await body(request), true);
    await notify(env, await getBooking(env, id), origin);
    return json(await getBooking(env, id), 201);
  }
  const match = /^\/api\/owner\/bookings\/([\da-f-]{36})$/.exec(path);
  if (method === 'POST' && match) return json(await ownerAction(env, match[1], await body(request), origin));
  fail(404, 'notFound');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname.startsWith('/api/')) return await api(request, env, url);
      if (!['GET', 'HEAD'].includes(request.method)) fail(405, 'invalidRequest');
      const path = ['/', '/gestion'].includes(url.pathname) || /^\/suivi\/[\da-f-]{36}$/.test(url.pathname) ? '/index.html' : url.pathname;
      const asset = env.LOCAL_ASSET ? await env.LOCAL_ASSET(path) : (Object.hasOwn(ASSETS, path) ? ASSETS[path] : null);
      if (!asset) fail(404, 'notFound');
      const bytes = typeof asset.bytes === 'string' ? Uint8Array.from(atob(asset.bytes), (char) => char.charCodeAt(0)) : asset.bytes;
      return new Response(request.method === 'HEAD' ? null : bytes, { headers: { ...securityHeaders, 'Content-Type': asset.type,
        'Cache-Control': ['/index.html', '/site.js', '/style.css'].includes(path) ? 'no-cache' : 'public, max-age=3600' } });
    } catch (error) {
      if (error instanceof AppError) return json({ error: error.message }, error.status);
      console.error('Request failed:', error.name);
      return json({ error: 'serverError' }, 500);
    }
  }
};

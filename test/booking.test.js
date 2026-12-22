import assert from 'node:assert/strict';
import { createHash, createHmac, randomUUID } from 'node:crypto';
import { test } from 'node:test';
import worker from '../server/app.js';
import { openDatabase } from '../scripts/sqlite.js';

const origin = 'https://example.test';
const passcode = 'fictitious-test-passcode-at-least-32-characters';

function fixture(t, options = {}) {
  const DB = openDatabase(':memory:');
  t.after(() => DB.close());
  let demoCode;
  const env = { DB, DEMO_MODE: '1', PUBLIC_ORIGIN: origin, OWNER_PASSCODE: passcode,
    SHOW_DEMO_CODE: (code) => { demoCode = code; }, ...options };
  const send = (path, data, custom = {}) => {
    const headers = { Origin: origin, ...custom };
    if (data !== undefined) headers['Content-Type'] = 'application/json';
    return worker.fetch(new Request((options.requestOrigin || origin) + path, {
      method: data === undefined ? 'GET' : 'POST',
      headers,
      ...(data === undefined ? {} : { body: JSON.stringify(data) })
    }), env);
  };
  const asOwner = async () => {
    const login = await send('/api/owner/login', { passcode });
    const { challenge } = await login.json();
    const auth = await send('/api/owner/verify', { challenge, code:demoCode });
    assert.equal(auth.status, 200);
    const Cookie = auth.headers.get('Set-Cookie').split(';', 1)[0];
    return (path, data) => send(path, data, { Cookie });
  };
  return { send, env, asOwner };
}

async function futureDay(send, weekday = 2) {
  const c = await (await send('/api/config')).json();
  const day = new Date(c.today + 'T12:00:00Z');
  do { day.setUTCDate(day.getUTCDate() + 1); } while (day.getUTCDay() !== weekday);
  return day.toISOString().slice(0, 10);
}
const order = (date, minute = 510, extra = {}) => ({
  date, minute, service: 'fade-beard', name: 'Client Test', channel: 'sms', contact: '506-555-0123', lang: 'fr', ...extra
});

test('the brief is reflected in the catalog and recurring schedule', async (t) => {
  const { send } = fixture(t);
  const site = await (await send('/api/config')).json();
  assert.deepEqual(site.services.map(({ price }) => price), [3000,4000,2500,2000,7000,10000]);
  assert.equal(site.duration, 30);
  assert.equal(site.payment, 'none');
  assert.deepEqual(site.channels, ['email', 'sms']);
  assert.equal(site.address, '338 Kendra St, Moncton, NB');
  const monday = await futureDay(send, 1);
  const sunday = await futureDay(send, 0);
  assert.deepEqual(await (await send('/api/slots?date=' + monday)).json(), { available: [], closed: true });
  const sundaySlots = await (await send('/api/slots?date=' + sunday)).json();
  assert.equal(sundaySlots.available.length, 19);
  assert.equal(sundaySlots.available.at(0), 510);
  assert.equal(sundaySlots.available.at(-1), 1050);
});

test('simultaneous requests reserve a slot once and only the owner can see contact details', async (t) => {
  const { send, asOwner } = fixture(t);
  const owner = await asOwner();
  const date = await futureDay(send);
  const responses = await Promise.all([send('/api/bookings', order(date)), send('/api/bookings', order(date))]);
  assert.deepEqual(responses.map((res) => res.status).sort(), [201,409]);
  const booking = await responses.find((res) => res.status === 201).json();
  assert.equal(booking.status, 'pending');
  const tracking = await (await send('/api/booking/' + booking.id)).json();
  assert.equal(tracking.status, 'pending');
  assert.ok(!('contact' in tracking) && !('name' in tracking));
  const { bookings } = await (await owner('/api/owner/data')).json();
  assert.equal(bookings[0].contact, '+15065550123');
  assert.equal(bookings[0].notification_state, 'none');
});

test('approval, rescheduling, cancellation, archive and manual creation', async (t) => {
  const { send, asOwner } = fixture(t);
  const owner = await asOwner();
  const date = await futureDay(send);
  const request = await (await send('/api/bookings', order(date))).json();
  const path = '/api/owner/bookings/' + request.id;
  const approved = await (await owner(path, { action:'approve' })).json();
  assert.equal(approved.status, 'confirmed');
  assert.equal(approved.notification_state, 'simulated');
  assert.equal((await owner(path, { action:'approve' })).status, 409);
  const rescheduled = await (await owner(path, { action:'move', date, minute:540 })).json();
  assert.equal(rescheduled.minute, 540);
  assert.equal(rescheduled.version, 2);
  assert.equal(rescheduled.notified_version, 2);
  const manual = await (await owner('/api/owner/bookings', order(date))).json();
  assert.equal(manual.status, 'confirmed');
  const cancelled = await (await owner(path, { action:'cancel' })).json();
  assert.equal(cancelled.status, 'cancelled');
  assert.ok((await (await send('/api/slots?date=' + date)).json()).available.includes(540));
  assert.equal((await owner(path, { action:'archive' })).status, 200);
  assert.deepEqual((await (await owner('/api/owner/data')).json()).bookings.map(({ id }) => id), [manual.id]);
  assert.equal((await (await send('/api/booking/' + request.id)).json()).status, 'cancelled');
});

test('overrides open Monday, block slots and leave an existing reservation available to the owner', async (t) => {
  const { send, asOwner } = fixture(t);
  const owner = await asOwner();
  const monday = await futureDay(send, 1);
  assert.equal((await send('/api/bookings', order(monday))).status, 409);
  assert.equal((await owner('/api/owner/hours', { key:'1', opens:540, closes:600 })).status, 200);
  assert.deepEqual((await (await send('/api/slots?date=' + monday)).json()).available, [540,570]);
  const booking = await send('/api/bookings', order(monday, 540));
  assert.equal(booking.status, 201);
  assert.equal((await owner('/api/owner/hours', { key:monday, opens:0, closes:0 })).status, 200);
  assert.equal((await (await send('/api/slots?date=' + monday)).json()).closed, true);
  assert.equal((await (await owner('/api/owner/data')).json()).bookings.length, 1);
  assert.equal((await owner('/api/owner/hours', { key:monday, reset:true })).status, 200);
  assert.deepEqual((await (await send('/api/slots?date=' + monday)).json()).available, [570]);
});

test('the same Codespaces browser origin may book through a loopback proxy, and stale requests get precise errors', async (t) => {
  const forwarded = 'https://demo-codespace-3000.app.github.dev';
  const { send } = fixture(t, { requestOrigin:'http://127.0.0.1:3000', PUBLIC_ORIGIN:'', DEMO_ORIGINS:[forwarded] });
  const date = await futureDay(send);
  const monday = await futureDay(send, 1);
  const headers = { Origin:forwarded };
  const checkError = async (data, expected, override = headers) => {
    assert.equal((await (await send('/api/bookings', data, override)).json()).error, expected);
  };
  await checkError(order(date), 'invalidOrigin', { Origin:'https://outside.example' });
  await checkError(order(date, 510, { contact:'123' }), 'invalidPhone');
  await checkError(order(date, 510, { channel:'email', contact:'123' }), 'invalidEmail');
  await checkError(order('2000-01-01'), 'datePast');
  await checkError(order(monday), 'closed');
  await checkError(order(date, 360), 'outsideHours');
  const booked = await send('/api/bookings', order(date), headers);
  assert.equal(booked.status, 201);
  assert.equal((await booked.json()).status, 'pending');
  await checkError(order(date), 'slotTaken');
});

test('refusing a request requires a reason and shows it on customer tracking', async (t) => {
  const { send, asOwner } = fixture(t);
  const owner = await asOwner();
  const date = await futureDay(send);
  const booking = await (await send('/api/bookings', order(date))).json();
  const path = '/api/owner/bookings/' + booking.id;
  assert.equal((await (await owner(path, { action:'decline' })).json()).error, 'declineReasonRequired');
  const reason = 'Le barbier est indisponible à cette heure.';
  assert.equal((await owner(path, { action:'decline', reason })).status, 200);
  const tracking = await (await send('/api/booking/' + booking.id)).json();
  assert.equal(tracking.status, 'declined');
  assert.equal(tracking.reason, reason);
  assert.ok((await (await send('/api/slots?date=' + date)).json()).available.includes(510));
});

const emailAuth = { OWNER_EMAIL:'owner@example.test', RESEND_API_KEY:'test-email', MAIL_FROM:'Barbershop <shop@example.test>' };

function mockedCode(calls) {
  const latest = calls.filter(({ input }) => JSON.parse(input.body).to[0] === emailAuth.OWNER_EMAIL).at(-1);
  return /^\d{6}$/m.exec(JSON.parse(latest.input.body).text)[0];
}

test('production requires both codes, invalidates pre-upgrade sessions and consumes each verification code once', async (t) => {
  const { send, env } = fixture(t, { DEMO_MODE:'0', ...emailAuth });
  const delivered = [];
  t.mock.method(globalThis, 'fetch', async (url, input) => {
    delivered.push({ url, input });
    return Response.json({ id:'provider-test' });
  });
  assert.equal((await send('/api/owner/data')).status, 401);
  assert.equal((await send('/api/owner/login', { passcode }, { Origin:'https://outside.example' })).status, 403);
  assert.equal((await send('/api/owner/login', { passcode:'incorrect' })).status, 401);
  const formerToken = randomUUID() + '-' + randomUUID();
  const formerDigest = createHash('sha256').update(formerToken).digest('hex');
  await env.DB.prepare('INSERT INTO sessions(digest, expires) VALUES(?, ?)').bind(formerDigest, 2147483647).run();
  assert.equal((await send('/api/owner/data', undefined, { Cookie:'__Host-yzr=' + formerToken })).status, 401);

  const login = await send('/api/owner/login', { passcode });
  assert.equal(login.status, 200);
  assert.equal(login.headers.get('Set-Cookie'), null);
  const { challenge } = await login.json();
  assert.equal((await send('/api/owner/data')).status, 401);
  const code = mockedCode(delivered);
  const wrong = code === '000000' ? '000001' : '000000';
  assert.equal((await (await send('/api/owner/verify', { challenge, code:wrong })).json()).error, 'invalidVerification');
  const attempts = await Promise.all([send('/api/owner/verify', { challenge, code }), send('/api/owner/verify', { challenge, code })]);
  assert.deepEqual(attempts.map(({status}) => status).sort(), [200,401]);
  const cookie = attempts.find(({status}) => status === 200).headers.get('Set-Cookie');
  assert.match(cookie, /Secure; HttpOnly; SameSite=Strict/);
  const headers = { Cookie:cookie.split(';',1)[0] };
  assert.equal((await send('/api/owner/data', undefined, headers)).status, 200);
  assert.equal((await send('/api/owner/logout', {}, headers)).status, 200);
  assert.equal((await send('/api/owner/data', undefined, headers)).status, 401);
  assert.equal((await (await send('/api/bookings', order(await futureDay(send)))).json()).error, 'bookingsClosed');
});

test('verification challenges expire and lock after repeated wrong codes', async (t) => {
  const { send, env } = fixture(t, { DEMO_MODE:'0', ...emailAuth });
  const delivered = [];
  t.mock.method(globalThis, 'fetch', async (url,input) => { delivered.push({ url,input }); return Response.json({ id:'test' }); });
  const first = await (await send('/api/owner/login', { passcode })).json();
  const firstCode = mockedCode(delivered);
  await env.DB.prepare('UPDATE owner_challenges SET expires = 0 WHERE id = ?').bind(first.challenge).run();
  assert.equal((await (await send('/api/owner/verify', { challenge:first.challenge, code:firstCode })).json()).error, 'verificationExpired');
  const { challenge } = await (await send('/api/owner/login', { passcode })).json();
  const code = mockedCode(delivered);
  const wrong = code === '000000' ? '000001' : '000000';
  for (let attempt = 1; attempt <= 5; attempt++) {
    const result = await (await send('/api/owner/verify', { challenge, code:wrong })).json();
    assert.equal(result.error, attempt === 5 ? 'verificationAttempts' : 'invalidVerification');
  }
  assert.equal((await (await send('/api/owner/verify', { challenge, code })).json()).error, 'verificationAttempts');
});

test('configured providers receive the selected language and channel; optional Stripe uses the stored price', async (t) => {
  const options = {
    DEMO_MODE:'0', OWNER_PASSCODE:passcode, BOOKINGS_ENABLED:'1',
    PAYMENT_MODE:'optional', STRIPE_SECRET_KEY:'test-key', STRIPE_WEBHOOK_SECRET:'test-webhook',
    ...emailAuth,
    TWILIO_ACCOUNT_SID:'testing', TWILIO_AUTH_TOKEN:'test-token', TWILIO_MESSAGING_SERVICE_SID:'test-sender'
  };
  const { send, env } = fixture(t, options);
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, input) => {
    calls.push({ url, input });
    if (url === 'https://api.stripe.com/v1/checkout/sessions') return Response.json({ id:'cs_test_1', url:'https://checkout.stripe.com/c/pay/test' });
    return Response.json({ id:'provider-test' });
  });
  const { challenge } = await (await send('/api/owner/login', { passcode })).json();
  const verification = await send('/api/owner/verify', { challenge, code:mockedCode(calls) });
  const auth = { Cookie:verification.headers.get('Set-Cookie').split(';',1)[0] };
  calls.length = 0;
  const date = await futureDay(send);
  const email = await (await send('/api/bookings', order(date, 510, { channel:'email', contact:'demo@example.test', lang:'en', price:1 }))).json();
  const sms = await (await send('/api/bookings', order(date, 540))).json();
  const approved = await (await send('/api/owner/bookings/' + email.id, { action:'approve' }, auth)).json();
  await send('/api/owner/bookings/' + sms.id, { action:'approve' }, auth);
  assert.equal(approved.notification_state, 'accepted');
  assert.match(JSON.parse(calls[0].input.body).subject, /Appointment confirmed/);
  assert.match(calls[1].input.body.get('Body'), /Rendez-vous confirmé/);
  const checkout = await send('/api/booking/' + email.id + '/pay', {});
  assert.equal(checkout.status, 200);
  assert.equal(calls[2].input.body.get('line_items[0][price_data][unit_amount]'), '4000');
  const event = { type:'checkout.session.completed', data:{ object:{ id:'cs_test_1', payment_status:'paid', currency:'cad', amount_total:4000, metadata:{ booking_id:email.id } } } };
  const stamp = Math.floor(Date.now() / 1000);
  const signature = createHmac('sha256', env.STRIPE_WEBHOOK_SECRET).update(stamp + '.' + JSON.stringify(event)).digest('hex');
  assert.equal((await send('/api/stripe/webhook', event, { 'Stripe-Signature':'t=' + stamp + ',v1=' + '00'.repeat(32) })).status, 400);
  assert.equal((await send('/api/stripe/webhook', event, { 'Stripe-Signature':'t=' + stamp + ',v1=' + signature })).status, 200);
  assert.equal((await send('/api/stripe/webhook', event, { 'Stripe-Signature':'t=' + stamp + ',v1=' + signature })).status, 200);
  assert.equal((await (await send('/api/booking/' + email.id)).json()).paid, 4000);
  const declined = await (await send('/api/bookings', order(date, 570, { lang:'en' }))).json();
  await send('/api/owner/bookings/' + declined.id, { action:'decline', reason:'The barber is unavailable.' }, auth);
  assert.match(calls.at(-1).input.body.get('Body'), /Reason: The barber is unavailable\./);
});

test('Codespaces demo sends real email only to its configured test inbox and keeps SMS simulated', async (t) => {
  const forwarded = 'https://demo-codespace-3000.app.github.dev';
  let printedCode = false;
  const { send } = fixture(t, {
    PUBLIC_ORIGIN:'', requestOrigin:'http://127.0.0.1:3000', DEMO_ORIGINS:[forwarded],
    DEMO_EMAIL_RECIPIENT:emailAuth.OWNER_EMAIL,
    RESEND_API_KEY:emailAuth.RESEND_API_KEY,
    MAIL_FROM:emailAuth.MAIL_FROM,
    SHOW_DEMO_CODE: () => { printedCode = true; }
  });
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, input) => {
    calls.push({ url, input });
    return Response.json({ id:'provider-test' });
  });
  const headers = { Origin:forwarded };
  const site = await (await send('/api/config')).json();
  assert.equal(site.demoEmail, true);
  assert.ok(!JSON.stringify(site).includes(emailAuth.OWNER_EMAIL));

  const date = await futureDay(send);
  const denied = await send('/api/bookings', order(date, 510, { channel:'email', contact:'someone@example.test' }), headers);
  assert.equal((await denied.json()).error, 'demoEmailAddress');
  const requested = await (await send('/api/bookings', order(date, 510, { channel:'email', contact:emailAuth.OWNER_EMAIL }), headers)).json();
  assert.equal(requested.status, 'pending');
  assert.equal(calls.length, 0);

  const login = await (await send('/api/owner/login', { passcode }, headers)).json();
  assert.equal(login.delivery, 'email');
  assert.equal(printedCode, false);
  const verified = await send('/api/owner/verify', { challenge:login.challenge, code:mockedCode(calls) }, headers);
  const auth = { ...headers, Cookie:verified.headers.get('Set-Cookie').split(';',1)[0] };

  const approved = await (await send('/api/owner/bookings/' + requested.id, { action:'approve' }, auth)).json();
  assert.equal(approved.notification_state, 'accepted');
  const confirmation = JSON.parse(calls[1].input.body);
  assert.deepEqual(confirmation.to, [emailAuth.OWNER_EMAIL]);
  assert.match(confirmation.subject, /\[Démo\].*Rendez-vous confirmé/);
  assert.ok(confirmation.text.includes(forwarded + '/suivi/' + requested.id));

  const sms = await (await send('/api/bookings', order(date, 540), headers)).json();
  const smsApproval = await (await send('/api/owner/bookings/' + sms.id, { action:'approve' }, auth)).json();
  assert.equal(smsApproval.notification_state, 'simulated');
  assert.equal(calls.length, 2);
});

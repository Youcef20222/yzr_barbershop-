const translations = {
  fr: {
    skip:'Aller au contenu', services:'Services', visit:'Le salon', book:'Réserver', heroA:'Du style.', heroB:'De la précision.',
    intro:'Dégradés, coupes classiques et entretien de la barbe. Réservez votre prochain passage chez YZR Barbershop31.',
    bookNow:'Prendre rendez-vous', seeServices:'Voir les services', hours:'Horaires habituels', regularHours:'8 h 30 – 18 h', openDays:'Jours d’ouverture', regularDays:'Mardi au dimanche',
    confirmation:'Confirmation', channelBoth:'SMS ou courriel', servicesPrices:'Services et tarifs', durationNote:'Environ 30 min par rendez-vous',
    bookTitle:'Votre prochain rendez-vous', bookingIntro:'Choisissez votre service et votre créneau. Le barbier vous confirmera le rendez-vous par le moyen de votre choix.',
    visitTitle:'Le salon à Moncton', ownerAccess:'Espace propriétaire', city:'Moncton, Nouveau-Brunswick', service:'Service', choose:'Sélectionner', date:'Date', slot:'Heure du rendez-vous', name:'Nom complet',
    channel:'Mode de confirmation', email:'Courriel', sms:'SMS', phone:'Téléphone mobile', appointmentLanguage:'Langue de la confirmation', sendRequest:'Envoyer ma demande',
    demoEmailNote:'Démo avec courriels réels. Utilisez la boîte de test configurée. Les SMS restent simulés.',
    demoEmailAddress:'Pour ce test, saisissez l’adresse courriel de la boîte de démonstration configurée.',
    pendingNote:'Le salon doit approuver votre demande avant de confirmer le rendez-vous.', demoNote:'Mode démo. Utilisez des coordonnées fictives. Aucun message ni paiement réel.',
    bookingDisabled:'Les demandes en ligne sont temporairement indisponibles.', loading:'Chargement…', chooseDate:'Choisissez une date pour voir les heures.',
    closed:'Le salon est fermé à cette date.', noSlots:'Aucun créneau disponible pour cette date.', _pending:'En attente', _confirmed:'Confirmé', _declined:'Refusé', _cancelled:'Annulé',
    received:'Demande reçue', tracking:'Suivre mon rendez-vous', trackingTitle:'Suivi du rendez-vous', keepLink:'Conservez ce lien pour vérifier le statut de votre rendez-vous.', copy:'Copier le lien', copied:'Lien copié.', copyFailed:'Vous pouvez copier l’adresse dans la barre du navigateur.', refresh:'Actualiser', payment:'Paiement',
    paid:'Montant payé', due:'Montant à payer en ligne', pay:'Payer en ligne', paymentPending:'La confirmation du paiement peut prendre quelques instants.', paidAtShop:'Espèces au salon', profile:'Profil du salon', directions:'Itinéraire', variableHours:'Selon le jour', byAppointment:'Sur rendez-vous', cashNotice:'Paiement en espèces au salon.', remaining:'Solde au salon',
    login:'Connexion du propriétaire', passcode:'Code d’accès', signIn:'Se connecter', signOut:'Se déconnecter', appointments:'Rendez-vous', availability:'Disponibilités',
    add:'Ajouter un rendez-vous', all:'Tous les statuts', active:'À venir', history:'Historique', shown:'Affichés', today:'Aujourd’hui', approved:'Confirmés à venir', requests:'Demandes en attente',
    confirmedToday:'Confirmés aujourd’hui', time:'Heure', client:'Client', emptyToday:'Aucun rendez-vous confirmé pour aujourd’hui.',
    empty:'Aucun rendez-vous dans cette vue.', approve:'Approuver', decline:'Refuser', cancel:'Annuler', archive:'Retirer de la liste', move:'Déplacer',
    send:'Réessayer l’envoi', close:'Fermer', save:'Enregistrer', saved:'Modifications enregistrées.', weekly:'Horaire hebdomadaire', exceptions:'Horaires exceptionnels', addException:'Ajouter une exception',
    ownerHoursNote:'Les changements concernent les créneaux libres. Les réservations existantes restent visibles.', opening:'Ouverture', closing:'Fermeture', shopClosed:'Fermé', remove:'Supprimer',
    notification:'Notification', note_accepted:'Acceptée par le fournisseur', note_failed:'Échec d’envoi', note_simulated:'Envoi simulé', note_unconfigured:'Canal à configurer', note_none:'À envoyer', note_sending:'En cours d’envoi',
    noPayment:'Aucun paiement en ligne', refundNote:'Paiement reçu. Si un remboursement est dû, effectuez-le dans Stripe.', linkOwner:'Lien de suivi',
    confirm_decline:'Refuser cette demande ?', confirm_cancel:'Annuler ce rendez-vous ?', confirm_archive:'Retirer ce rendez-vous de la liste ?', done:'Action enregistrée.',
    invalidDate:'Choisissez une date valide dans les 60 prochains jours.', invalidTime:'Choisissez une heure valide.', slotTaken:'Ce créneau est indisponible. Choisissez une autre heure.',
    invalidRequest:'Impossible de traiter cette demande.', invalidCustomer:'Choisissez un service et saisissez le nom complet.', invalidChannel:'Choisissez un mode de confirmation disponible.',
    invalidContact:'Vérifiez les coordonnées saisies.', invalidLogin:'Code d’accès incorrect.', invalidHours:'Utilisez des heures par tranches de 30 minutes. La fermeture doit suivre l’ouverture.',
    invalidAction:'Cette action est indisponible. Actualisez la page.', notFound:'Ce rendez-vous est introuvable.', paymentUnavailable:'Le paiement est temporairement indisponible.',
    unauthorized:'Connectez-vous pour accéder à cette page.', slowDown:'Trop de tentatives. Réessayez dans quelques minutes.', serverError:'Une erreur est survenue. Réessayez dans un instant.',
    returnHome:'Retour au salon', continueLogin:'Continuer', verifyTitle:'Vérification du propriétaire', verificationCode:'Code de vérification à 6 chiffres',
    verify:'Vérifier et se connecter', restartLogin:'Revenir au code d’accès', demoLogin:'Le code d’accès de démonstration s’affiche dans le terminal au démarrage.',
    demoVerification:'Le code de vérification vient de s’afficher dans le terminal. Il expire dans 10 minutes.',
    emailVerification:'Un code a été envoyé au courriel du propriétaire. Il expire dans 10 minutes.',
    ownerVerificationSetup:'La connexion propriétaire est indisponible. Le courriel de vérification du salon doit être configuré.',
    verificationDeliveryFailed:'Le courriel de vérification n’a pas pu être envoyé. Réessayez dans quelques instants.',
    verificationFormat:'Saisissez les 6 chiffres du code de vérification.', invalidVerification:'Le code de vérification est incorrect.',
    verificationExpired:'Ce code a expiré ou a déjà été utilisé. Revenez au code d’accès pour en recevoir un nouveau.',
    verificationAttempts:'Le nombre maximal d’essais est atteint. Revenez au code d’accès pour obtenir un nouveau code.',
    invalidOrigin:'Le site a refusé cette demande car l’adresse de cette page est différente de celle autorisée. Rouvrez le lien officiel et réessayez.',
    bookingsClosed:'Le salon a désactivé les demandes de réservation en ligne.', bookingsSetup:'Le salon doit terminer la configuration de son adresse web avant de recevoir des demandes.',
    confirmationSetup:'Le salon doit configurer son service SMS ou courriel avant de recevoir des demandes.',
    datePast:'Cette date est passée. Choisissez une date à venir.', dateTooFar:'Le calendrier est ouvert pour les 60 prochains jours. Choisissez une date plus proche.',
    timePast:'Cette heure est passée. Choisissez un créneau à venir.', outsideHours:'Ce créneau est en dehors de l’horaire du salon. Choisissez une autre heure.',
    slotChanged:'La disponibilité a changé pendant votre demande. Choisissez un nouveau créneau.',
    invalidService:'Choisissez une prestation dans la liste.', invalidName:'Saisissez votre nom complet pour la réservation.',
    invalidEmail:'Saisissez une adresse courriel valide, par exemple nom@exemple.ca.', invalidPhone:'Saisissez un numéro de mobile valide, avec l’indicatif régional ou le code pays.',
    connectionError:'La connexion au site a été interrompue. Vérifiez le réseau ou rouvrez l’aperçu.',
    unexpectedResponse:'Le serveur a renvoyé une page inattendue. Rouvrez l’aperçu et réessayez.',
    declineReason:'Motif du refus', declineReasonHint:'Ce motif sera visible par le client et inclus dans sa notification.',
    declineReasonRequired:'Indiquez un motif de refus de 240 caractères ou moins.'
  },
  en: {
    skip:'Skip to content', services:'Services', visit:'The shop', book:'Book now', heroA:'Sharp cuts.', heroB:'Clean fades.',
    intro:'Fades, classic cuts and beard grooming. Book your next visit to YZR Barbershop31.',
    bookNow:'Book an appointment', seeServices:'Explore services', hours:'Regular hours', regularHours:'8:30 a.m. – 6:00 p.m.', openDays:'Open days', regularDays:'Tuesday to Sunday',
    confirmation:'Confirmation', channelBoth:'Text or email', servicesPrices:'Services & prices', durationNote:'About 30 min per appointment',
    bookTitle:'Your next appointment', bookingIntro:'Pick a service and a time. Your barber will confirm your appointment using the contact method you choose.',
    visitTitle:'The shop in Moncton', ownerAccess:'Owner dashboard', city:'Moncton, New Brunswick', service:'Service', choose:'Select', date:'Date', slot:'Appointment time', name:'Full name',
    channel:'Confirmation method', email:'Email', sms:'Text message', phone:'Mobile phone', appointmentLanguage:'Confirmation language', sendRequest:'Send my request',
    demoEmailNote:'Demo with real email. Use the configured test inbox. Text messages are simulated.',
    demoEmailAddress:'For this test, enter the email address of the configured demo inbox.',
    pendingNote:'The shop will review your request before confirming the appointment.', demoNote:'Demo mode. Use fictional contact details. Messages and payments are simulated or disabled.',
    bookingDisabled:'Online appointment requests are temporarily unavailable.', loading:'Loading…', chooseDate:'Choose a date to view available times.',
    closed:'The shop is closed on this date.', noSlots:'There are no available times on this date.', _pending:'Pending', _confirmed:'Confirmed', _declined:'Declined', _cancelled:'Cancelled',
    received:'Request received', tracking:'Track my appointment', trackingTitle:'Appointment status', keepLink:'Keep this link to check your appointment status.', copy:'Copy link', copied:'Link copied.', copyFailed:'You can copy the address from your browser’s address bar.', refresh:'Refresh', payment:'Payment',
    paid:'Amount paid', due:'Amount due online', pay:'Pay online', paymentPending:'Your payment may take a moment to register.', paidAtShop:'Cash at the shop', profile:'Barbershop profile', directions:'Get directions', variableHours:'Varies by day', byAppointment:'By appointment', cashNotice:'Pay in cash at the shop.', remaining:'Balance at the shop',
    login:'Owner sign-in', passcode:'Passcode', signIn:'Sign in', signOut:'Sign out', appointments:'Appointments', availability:'Availability',
    add:'Add an appointment', all:'All statuses', active:'Upcoming', history:'History', shown:'Shown', today:'Today', approved:'Upcoming confirmed', requests:'Pending requests',
    confirmedToday:'Confirmed today', time:'Time', client:'Client', emptyToday:'No confirmed appointments today.',
    empty:'There are no appointments in this view.', approve:'Approve', decline:'Decline', cancel:'Cancel', archive:'Remove from list', move:'Reschedule',
    send:'Retry notification', close:'Close', save:'Save', saved:'Changes saved.', weekly:'Weekly hours', exceptions:'Date-specific hours', addException:'Add a date exception',
    ownerHoursNote:'Changes apply to open time slots. Existing appointments stay visible.', opening:'Opens', closing:'Closes', shopClosed:'Closed', remove:'Remove',
    notification:'Notification', note_accepted:'Accepted by provider', note_failed:'Delivery failed', note_simulated:'Simulated', note_unconfigured:'Channel setup required', note_none:'Ready to send', note_sending:'Sending',
    noPayment:'No online payment', refundNote:'Payment received. If a refund is due, issue it in Stripe.', linkOwner:'Appointment status link',
    confirm_decline:'Decline this request?', confirm_cancel:'Cancel this appointment?', confirm_archive:'Remove this appointment from the list?', done:'Action saved.',
    invalidDate:'Choose a valid date within the next 60 days.', invalidTime:'Choose a valid time.', slotTaken:'This time is unavailable. Choose another time.',
    invalidRequest:'We could not process this request.', invalidCustomer:'Choose a service and enter a full name.', invalidChannel:'Choose an available confirmation method.',
    invalidContact:'Check the contact details you entered.', invalidLogin:'Incorrect passcode.', invalidHours:'Use 30-minute increments. Closing time must follow opening time.',
    invalidAction:'This action is unavailable. Refresh the page.', notFound:'This appointment could not be found.', paymentUnavailable:'Payment is temporarily unavailable.',
    unauthorized:'Sign in to access this page.', slowDown:'Too many attempts. Try again in a few minutes.', serverError:'Something went wrong. Try again in a moment.',
    returnHome:'Back to the shop', continueLogin:'Continue', verifyTitle:'Owner verification', verificationCode:'6-digit verification code',
    verify:'Verify and sign in', restartLogin:'Return to passcode', demoLogin:'The demo passcode is printed in the terminal when the server starts.',
    demoVerification:'The verification code was printed in the terminal. It expires in 10 minutes.',
    emailVerification:'A code was sent to the owner’s email. It expires in 10 minutes.',
    ownerVerificationSetup:'Owner sign-in is unavailable. The shop must configure its verification email.',
    verificationDeliveryFailed:'The verification email could not be sent. Try again in a moment.',
    verificationFormat:'Enter the 6 digits of the verification code.', invalidVerification:'The verification code is incorrect.',
    verificationExpired:'This code has expired or was already used. Return to the passcode step to get a new one.',
    verificationAttempts:'Too many attempts. Return to the passcode step to get a new code.',
    invalidOrigin:'The site blocked this request because this page uses a different address than the one allowed. Reopen the official link and try again.',
    bookingsClosed:'The shop has turned off online booking requests.', bookingsSetup:'The shop must finish configuring its web address before taking requests.',
    confirmationSetup:'The shop must set up text or email confirmations before taking requests.',
    datePast:'This date has passed. Choose a future date.', dateTooFar:'Bookings are open for the next 60 days. Choose an earlier date.',
    timePast:'This time has passed. Choose a future time.', outsideHours:'This time is outside the shop’s hours. Choose another time.',
    slotChanged:'Availability changed while you were booking. Choose a new time.',
    invalidService:'Choose a service from the list.', invalidName:'Enter your full name for the appointment.',
    invalidEmail:'Enter a valid email address, such as name@example.ca.', invalidPhone:'Enter a valid mobile number with the area or country code.',
    connectionError:'The connection to the site was interrupted. Check your network or reopen the preview.',
    unexpectedResponse:'The server returned an unexpected page. Reopen the preview and try again.',
    declineReason:'Reason for declining', declineReasonHint:'The client can see this reason and will receive it with their notification.',
    declineReasonRequired:'Enter a reason for declining, up to 240 characters.'
  }
};

const $ = (selector, from = document) => from.querySelector(selector);
const $$ = (selector, from = document) => [...from.querySelectorAll(selector)];
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
let language = navigator.language.startsWith('en') ? 'en' : 'fr';
try {
  const stored = localStorage.getItem('yzr-language');
  if (['fr', 'en'].includes(stored)) language = stored;
} catch {}
const t = (key) => translations[language][key] || translations.fr[key] || translations[language].serverError;
const locale = () => language === 'fr' ? 'fr-CA' : 'en-CA';
const money = (value) => new Intl.NumberFormat(locale(), { style:'currency', currency:'CAD', maximumFractionDigits: value % 100 ? 2 : 0, minimumFractionDigits: value % 100 ? 2 : 0 }).format(value / 100);
const dayText = (day) => new Intl.DateTimeFormat(locale(), { dateStyle:'full', timeZone:'UTC' }).format(new Date(day + 'T12:00:00Z'));
const rawTime = (minute) => [Math.floor(minute / 60), minute % 60].map((n) => String(n).padStart(2, '0')).join(':');
const atTime = (minute) => language === 'fr' ? rawTime(minute).replace(':', ' h ') : new Intl.DateTimeFormat('en-CA', { hour:'numeric', minute:'2-digit', timeZone:'UTC' }).format(new Date(Date.UTC(2026, 0, 1, 0, minute)));
const clockOptions = (selected, closing = false) => Array.from({ length:48 }, (_, i) => (closing ? i+1 : i)*30)
  .map((minute) => `<option value="${minute}" ${minute === selected ? 'selected' : ''}>${minute === 1440 ? '24:00' : atTime(minute)}</option>`).join('');
const main = $('#standalone');
const bookingPanel = $('#booking-panel');
const path = location.pathname;
const trackId = /^\/suivi\/([\da-f-]{36})$/.exec(path)?.[1];
const isAdmin = path === '/gestion';
let settings;
let currentView = 'appointments';
let filterStatus = 'all';
let filterTime = 'active';
let dashboard;
let ownerChallenge;
let ownerDelivery;
let bookingResult;
let draft = { channel:'email', minute:null };
let loadNumber = 0;

async function api(path, data) {
  let response;
  try {
    response = await fetch(path, data === undefined ? {} : {
      method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(data)
    });
  } catch { throw new Error('connectionError'); }
  let output;
  try { output = await response.json(); }
  catch { throw new Error('unexpectedResponse'); }
  if (!response.ok) throw new Error(output.error || 'serverError');
  return output;
}

function textStatus(node, message, error = false) {
  if (!node) return;
  node.textContent = message;
  node.classList.toggle('error', error);
}

function translate() {
  document.documentElement.lang = language;
  $$('[data-i]').forEach((node) => { node.textContent = t(node.dataset.i); });
  $$('[data-lang]').forEach((node) => node.setAttribute('aria-pressed', String(node.dataset.lang === language)));
  $('.nav').setAttribute('aria-label', language === 'fr' ? 'Navigation principale' : 'Main navigation');
}
const itemFor = (id) => settings.services.find((item) => item.id === id);
const serviceName = (id) => itemFor(id)?.[language] || id;
const labelOptions = (options, selected) => options.map(([value, text]) => `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(text)}</option>`).join('');
const serviceOptions = (selected) => labelOptions([['', t('choose')], ...settings.services.map((item) => [item.id, item[language] + ' · ' + money(item.price)])], selected);
const dateInput = (value) => `<input name="date" type="date" min="${settings.today}" max="${settings.maxDay}" value="${esc(value || settings.suggestedDay)}" required>`;
const badge = (state) => `<span class="status-pill ${esc(state)}">${t('_' + state)}</span>`;
const feedback = '<p class="form-message field-wide" role="status" aria-live="polite"></p>';
const button = (label, style = 'outline', attrs = '') => `<button type="button" class="button ${style}" ${attrs}>${t(label)}</button>`;
const statusPath = (id) => '/suivi/' + id;

function publicContent() {
  const opened = settings.week.filter(({ opens, closes }) => opens !== closes);
  const defaults = opened.map(({ day_key }) => day_key).join(',') === '2,3,4,5,6,0';
  const hoursChange = opened.some(({ opens, closes }) => opens !== opened[0]?.opens || closes !== opened[0]?.closes);
  if (opened.length) {
    $('[data-i="regularHours"]').textContent = hoursChange ? t('variableHours')
      : opened[0].opens === 510 && opened[0].closes === 1080 ? t('regularHours')
      : atTime(opened[0].opens) + ' – ' + (opened[0].closes === 1440 ? '24:00' : atTime(opened[0].closes));
  } else $('[data-i="regularHours"]').textContent = t('byAppointment');
  if (!defaults) {
    const days = new Intl.DateTimeFormat(locale(), { weekday:'short', timeZone:'UTC' });
    $('[data-i="regularDays"]').textContent = opened.map(({ day_key }) => days.format(new Date(Date.UTC(2026,0,4 + Number(day_key))))).join(' · ') || t('byAppointment');
  }
  $('#service-cards').innerHTML = settings.services.map((service) => `<article class="card"><div class="card-top"><h3>${esc(service[language])}</h3><span class="price">${money(service.price)}</span></div><a class="card-link" href="#reservation" data-service="${service.id}">${t('book')}</a></article>`).join('');
  $('#address').textContent = settings.address || t('city');
  $('#visit-details').innerHTML = [
    settings.address ? `<a class="button outline" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}" target="_blank" rel="noopener noreferrer">${t('directions')}</a>` : '',
    settings.profile ? `<a class="button outline" href="${esc(settings.profile)}" target="_blank" rel="noopener noreferrer">${t('profile')}</a>` : '',
    settings.phone ? `<a class="button outline" href="tel:${esc(settings.phone.replace(/[^+0-9]/g,''))}">${esc(settings.phone)}</a>` : '',
    settings.instagram ? `<a class="button outline" href="${esc(settings.instagram)}" target="_blank" rel="noopener noreferrer">Instagram</a>` : ''
  ].join('');
  $$('.card-link').forEach((anchor) => anchor.addEventListener('click', () => {
    if (!settings.enabled) return;
    bookingResult = null;
    const form = $('#booking-form');
    if (form) readDraft();
    draft.service = anchor.dataset.service;
    renderBooking();
  }));
}

function readDraft() {
  const form = $('#booking-form');
  if (form) Object.assign(draft, Object.fromEntries(new FormData(form)));
}

function contactField(form, value = '') {
  const channel = form.elements.channel.value;
  const label = $('[data-contact-label]', form);
  const input = form.elements.contact;
  label.textContent = channel === 'sms' ? t('phone') : t('email');
  input.type = channel === 'sms' ? 'tel' : 'email';
  input.autocomplete = channel === 'sms' ? 'tel' : 'email';
  input.value = value;
  input.placeholder = channel === 'sms' ? '+1 506 555 0123' : 'nom@example.com';
}

async function renderSlots(container, day, selected, onChange, shouldApply = () => true) {
  container.innerHTML = `<p class="note">${t(day ? 'loading' : 'chooseDate')}</p>`;
  if (!day) return;
  try {
    const slotData = await api('/api/slots?date=' + encodeURIComponent(day));
    if (!container.isConnected || !shouldApply()) return;
    if (!slotData.available.includes(selected)) onChange(null);
    if (!slotData.available.length) {
      container.innerHTML = `<p class="note">${t(slotData.closed ? 'closed' : 'noSlots')}</p>`;
      return;
    }
    container.innerHTML = '<div class="slots">' + slotData.available.map((minute) => `<button class="slot" type="button" data-minute="${minute}" aria-pressed="${minute === selected}">${atTime(minute)}</button>`).join('') + '</div>';
    $$('.slot', container).forEach((slot) => slot.addEventListener('click', () => {
      $$('.slot', container).forEach((other) => other.setAttribute('aria-pressed', String(other === slot)));
      onChange(Number(slot.dataset.minute));
    }));
  } catch (error) {
    if (container.isConnected && shouldApply()) container.innerHTML = `<p class="form-message error">${t(error.message)}</p>`;
  }
}

function renderBooking() {
  if (bookingResult) {
    bookingPanel.innerHTML = `<h3>${t('received')}</h3>${badge('pending')}<p>${esc(serviceName(bookingResult.service))} · ${dayText(bookingResult.date)} · ${atTime(bookingResult.minute)}</p><p class="note">${t('keepLink')}</p><div class="row-actions"><a class="button lime" href="${statusPath(bookingResult.id)}">${t('tracking')}</a></div>`;
    return;
  }
  if (!settings.enabled) {
    bookingPanel.innerHTML = `<p class="note">${t(settings.disabledReason || 'bookingDisabled')}</p>`;
    return;
  }
  if (!settings.channels.includes(draft.channel)) draft.channel = settings.channels[0];
  bookingPanel.innerHTML = `<form id="booking-form" class="form-grid">
    ${settings.demo ? `<p class="note field-wide">${t(settings.demoEmail ? 'demoEmailNote' : 'demoNote')}</p>` : ''}
    <label class="field"><span>${t('service')}</span><select name="service" required>${serviceOptions(draft.service || '')}</select></label>
    <label class="field"><span>${t('date')}</span>${dateInput(draft.date)}</label>
    <fieldset class="field-wide"><legend>${t('slot')}</legend><div data-slots aria-live="polite"></div></fieldset>
    <label class="field"><span>${t('name')}</span><input name="name" autocomplete="name" maxlength="100" minlength="2" value="${esc(draft.name)}" required></label>
    <label class="field"><span>${t('channel')}</span><select name="channel">${labelOptions(settings.channels.map((c) => [c, t(c)]), draft.channel)}</select></label>
    <label class="field field-wide"><span data-contact-label></span><input name="contact" maxlength="160" required></label>
    <label class="trap">Website<input name="website" tabindex="-1" autocomplete="off"></label>
    <p class="note field-wide">${t('pendingNote')} ${settings.payment === 'none' ? t('cashNotice') : ''}</p>
    ${feedback}<button class="button lime field-wide" type="submit">${t('sendRequest')}</button>
  </form>`;
  const form = $('#booking-form');
  contactField(form, draft.contact);
  const loadSlots = () => {
    const count = ++loadNumber;
    return renderSlots($('[data-slots]', form), form.elements.date.value, draft.minute, (minute) => { draft.minute = minute; }, () => count === loadNumber);
  };
  loadSlots();
  form.elements.date.addEventListener('change', () => { draft.minute = null; loadSlots(); });
  form.elements.channel.addEventListener('change', () => contactField(form));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = $('.form-message', form);
    if (draft.minute === null) { textStatus(message, t('invalidTime'), true); return; }
    const submit = $('[type=submit]', form);
    submit.disabled = true;
    readDraft();
    try {
      bookingResult = await api('/api/bookings', { ...draft, lang:language });
      draft = { channel:'email', minute:null };
      renderBooking();
      $('a', bookingPanel).focus();
    } catch (error) {
      textStatus(message, t(error.message), true);
      if (['slotTaken','slotChanged','closed','outsideHours','timePast'].includes(error.message)) {
        draft.minute = null;
        loadSlots();
      }
    } finally { submit.disabled = false; }
  });
}

function pageTitle(title) {
  main.innerHTML = `<h1 id="page-title">${t(title)}</h1><p class="form-message" role="status"></p><div id="view"></div>`;
}
function report(error) { textStatus($('.form-message', main), t(error.message), true); }

async function tracking() {
  pageTitle('trackingTitle');
  const view = $('#view', main);
  view.textContent = t('loading');
  try {
    const check = location.search.includes('paid=1');
    const row = await api('/api/booking/' + trackId + (check ? '?paid=1' : ''));
    view.innerHTML = `<article class="panel track-card">${badge(row.status)}
      <dl class="detail-list"><dt>${t('service')}</dt><dd>${esc(serviceName(row.service))}</dd><dt>${t('date')}</dt><dd>${dayText(row.date)} · ${atTime(row.minute)}</dd>
      ${row.paid ? `<dt>${t('paid')}</dt><dd>${money(row.paid)}</dd>${row.paid < row.price ? `<dt>${t('remaining')}</dt><dd>${money(row.price-row.paid)}</dd>` : ''}`
        : row.status === 'confirmed' && row.paymentDue && settings.online ? `<dt>${t('due')}</dt><dd>${money(row.paymentDue)}</dd>`
        : row.status === 'confirmed' ? `<dt>${t('payment')}</dt><dd>${t('paidAtShop')}</dd>` : ''}
      </dl>
      ${row.status === 'pending' ? `<p class="note">${t('pendingNote')}</p>` : ''}
      ${row.reason ? `<p><strong>${t('declineReason')}</strong><br>${esc(row.reason)}</p>` : ''}
      ${check && !row.paid ? `<p class="note">${t('paymentPending')}</p>` : ''}
      ${feedback}
      <div class="row-actions">
        ${row.status === 'confirmed' && row.paymentDue && !row.paid && settings.online ? button('pay','lime','id="pay"') : ''}
        ${button('copy','outline','id="copy"')}${button('refresh','outline','id="refresh"')}
      </div></article>`;
    $('#refresh', view).onclick = tracking;
    $('#copy', view).onclick = async () => {
      try { await navigator.clipboard.writeText(location.origin + statusPath(trackId)); textStatus($('.form-message', view), t('copied')); }
      catch { textStatus($('.form-message', view), t('copyFailed')); }
    };
    if ($('#pay', view)) $('#pay', view).onclick = async (event) => {
      event.currentTarget.disabled = true;
      try { location.assign((await api('/api/booking/' + trackId + '/pay', {})).url); }
      catch (error) { textStatus($('.form-message', view), t(error.message), true); $('#pay', view).disabled = false; }
    };
  } catch (error) { view.textContent = ''; report(error); }
}

async function renderAdmin() {
  const owner = await api('/api/owner/session');
  if (owner.owner) {
    ownerChallenge = undefined;
    await loadDashboard();
    return;
  }
  ownerLoginForm();
}

function ownerLoginForm() {
  pageTitle(ownerChallenge ? 'verifyTitle' : 'login');
  const view = $('#view', main);
  const step = ownerChallenge;
  view.innerHTML = step
    ? `<form class="panel track-card form-grid">
      <p class="note field-wide">${t(ownerDelivery === 'terminal' ? 'demoVerification' : 'emailVerification')}</p>
      <label class="field field-wide"><span>${t('verificationCode')}</span><input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required></label>
      <button class="button lime" type="submit">${t('verify')}</button>${button('restartLogin','outline','data-restart')}
    </form>`
    : `<form class="panel track-card form-grid">
      ${settings.demo ? `<p class="note field-wide">${t('demoLogin')}</p>` : ''}
      <label class="field field-wide"><span>${t('passcode')}</span><input type="password" name="passcode" autocomplete="current-password" required></label>
      <button class="button lime" type="submit">${t('continueLogin')}</button>
    </form>`;
  const form = $('form', view);
  if (step) {
    $('[data-restart]', form).onclick = () => { ownerChallenge = undefined; ownerLoginForm(); };
    form.elements.code.focus();
  }
  form.onsubmit = async (event) => {
    event.preventDefault();
    const submit = $('[type=submit]', form);
    submit.disabled = true;
    textStatus($('.form-message', main), '');
    try {
      if (step) {
        await api('/api/owner/verify', { challenge:step, code:form.elements.code.value });
        ownerChallenge = undefined;
        await loadDashboard();
      } else {
        const { challenge, delivery } = await api('/api/owner/login', { passcode:form.elements.passcode.value, lang:language });
        ownerChallenge = challenge;
        ownerDelivery = delivery;
        ownerLoginForm();
      }
    } catch (error) { report(error); }
    finally { submit.disabled = false; }
  };
}

async function loadDashboard(message) {
  dashboard = await api('/api/owner/data');
  renderDashboard(message);
}

function renderDashboard(message) {
  main.innerHTML = `<div class="dashboard-header"><h2>${t('ownerAccess')}</h2>${button('signOut','outline','id="leave"')}</div>
    ${settings.demo ? `<p class="note">${t(settings.demoEmail ? 'demoEmailNote' : 'demoNote')}</p>` : ''}
    <div class="admin-tabs">
      ${button('appointments', 'outline' + (currentView === 'appointments' ? ' active' : ''), 'data-view="appointments"')}
      ${button('confirmedToday', 'outline' + (currentView === 'today' ? ' active' : ''), 'data-view="today"')}
      ${button('availability', 'outline' + (currentView === 'availability' ? ' active' : ''), 'data-view="availability"')}
    </div><p id="admin-message" class="form-message" role="status"></p><div id="view"></div>`;
  if (message) textStatus($('#admin-message'), message);
  if ($('#leave')) $('#leave').onclick = async () => {
    try { await api('/api/owner/logout', {}); await renderAdmin(); } catch (error) { report(error); }
  };
  $$('[data-view]', main).forEach((tab) => {
    tab.setAttribute('aria-pressed', String(tab.dataset.view === currentView));
    tab.onclick = async () => {
      currentView = tab.dataset.view;
      try {
        if (currentView === 'today') await loadDashboard();
        else renderDashboard();
        main.querySelector('[data-view="' + currentView + '"]')?.focus();
      } catch (error) { report(error); }
    };
  });
  if (currentView === 'appointments') renderAppointments();
  else if (currentView === 'today') renderConfirmedToday();
  else renderHours();
}

function confirmedToday() {
  return dashboard.bookings.filter((row) => row.service_date === dashboard.today && row.status === 'confirmed');
}

function renderConfirmedToday() {
  const rows = confirmedToday();
  const view = $('#view', main);
  const date = dayText(dashboard.today);
  view.innerHTML = `<section class="panel">
    <div class="dashboard-header">
      <h3 id="confirmed-date">${date}</h3>
      ${button('refresh', 'outline', 'id="refresh-today"')}
    </div>
    ${rows.length ? `<div class="schedule-scroll" role="region" aria-labelledby="confirmed-date" tabindex="0">
      <table class="schedule-table" aria-labelledby="confirmed-date">
        <thead><tr><th scope="col">${t('time')}</th><th scope="col">${t('date')}</th><th scope="col">${t('client')}</th><th scope="col">${t('service')}</th></tr></thead>
        <tbody>${rows.map((row) => `<tr>
          <th scope="row"><time datetime="${rawTime(row.minute)}">${atTime(row.minute)}</time></th>
          <td><time datetime="${row.service_date}">${date}</time></td>
          <td>${esc(row.name)}</td><td>${esc(serviceName(row.service))}</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>` : `<p class="note">${t('emptyToday')}</p>`}
  </section>`;
  $('#refresh-today', view).onclick = async () => {
    try {
      await loadDashboard();
      $('#refresh-today', main)?.focus();
    } catch (error) { report(error); }
  };
}

function renderAppointments() {
  const rows = dashboard.bookings;
  const view = $('#view', main);
  const stateOptions = ['pending','confirmed','declined','cancelled'].map((state) => [state, t('_' + state)]);
  const upcoming = (row) => row.service_date >= dashboard.today && ['confirmed','pending'].includes(row.status);
  const filtered = rows.filter((row) => (filterStatus === 'all' || row.status === filterStatus)
    && (filterTime === 'all' || (filterTime === 'active' ? upcoming(row) : !upcoming(row))));
  view.innerHTML = `<div class="stats">
    <div class="stat"><strong>${rows.filter((row) => row.status === 'pending').length}</strong>${t('requests')}</div>
    <div class="stat"><strong>${confirmedToday().length}</strong>${t('today')}</div>
    <div class="stat"><strong>${rows.filter((row) => upcoming(row) && row.status === 'confirmed').length}</strong>${t('approved')}</div>
  </div><div class="toolbar">
  ${button('add','lime','id="add"')}
  <select id="when" aria-label="${t('date')}">${labelOptions([['active',t('active')],['history',t('history')],['all',t('appointments')]],filterTime)}</select>
  <select id="status" aria-label="${t('all')}">${labelOptions([['all',t('all')],...stateOptions],filterStatus)}</select></div>
  <div class="appointments">${filtered.length ? filtered.map(appointment).join('') : `<p class="note">${t('empty')}</p>`}</div>`;
  $('#add').onclick = () => appointmentDialog();
  $('#when').onchange = (event) => { const id = event.target.id; filterTime = event.target.value; renderAppointments(); $('#' + id).focus(); };
  $('#status').onchange = (event) => { const id = event.target.id; filterStatus = event.target.value; renderAppointments(); $('#' + id).focus(); };
  $$('[data-action]', view).forEach((control) => {
    control.onclick = async () => {
      const row = rows.find(({ id }) => id === control.closest('[data-id]').dataset.id);
      const action = control.dataset.action;
      if (action === 'move') { appointmentDialog(row); return; }
      if (action === 'decline') { declineDialog(row); return; }
      if (['cancel','archive'].includes(action) && !window.confirm(t('confirm_' + action) + (row.paid && action === 'cancel' ? '\n' + t('refundNote') : ''))) return;
      control.disabled = true;
      try {
        await api('/api/owner/bookings/' + row.id, { action });
        if (action === 'cancel') filterTime = 'all';
        await loadDashboard(t('done'));
      } catch (error) { report(error); }
      finally { control.disabled = false; }
    };
  });
}

function appointment(row) {
  const open = ['pending','confirmed'].includes(row.status);
  const actionButton = (label, action, style = 'outline') => button(label, style, 'data-action="' + action + '"');
  const canNotify = row.status !== 'pending' && !['accepted','simulated'].includes(row.notification_state);
  return `<article class="appointment" data-id="${row.id}">
    <div class="row-top"><h3>${esc(row.name)} · ${esc(serviceName(row.service))}</h3>${badge(row.status)}</div>
    <p>${dayText(row.service_date)} · ${atTime(row.minute)} · ${money(row.price)}</p>
    <p class="note">${t(row.channel)} · ${esc(row.contact)} · ${row.lang.toUpperCase()}${row.status === 'pending' ? '' : ' · ' + t('notification') + ' — ' + t('note_' + row.notification_state)}</p>
    ${row.decision_reason ? `<p class="note"><strong>${t('declineReason')}</strong> · ${esc(row.decision_reason)}</p>` : ''}
    <p class="note">${row.paid ? t('paid') + ' · ' + money(row.paid) : row.payment_due ? t('due') + ' · ' + money(row.payment_due) : t('noPayment')}${row.paid && row.status === 'cancelled' ? ' · ' + t('refundNote') : ''}</p>
    <div class="row-actions">
      ${row.status === 'pending' ? actionButton('approve','approve','lime') + actionButton('decline','decline','danger') : ''}
      ${row.status === 'confirmed' ? actionButton('cancel','cancel','danger') : ''}
      ${open ? actionButton('move','move') : actionButton('archive','archive')}
      ${canNotify ? actionButton('send','notify') : ''}
      <a class="button outline" href="${statusPath(row.id)}" target="_blank" rel="noopener">${t('linkOwner')}</a>
    </div></article>`;
}

function declineDialog(row) {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby','decline-title');
  dialog.innerHTML = `<h3 id="decline-title">${t('confirm_decline')}</h3><form class="form-grid">
    <label class="field field-wide"><span>${t('declineReason')}</span><textarea name="reason" maxlength="240" rows="3" required aria-describedby="reason-note"></textarea></label>
    <p class="note field-wide" id="reason-note">${t('declineReasonHint')}</p>
    ${feedback}<button class="button danger" type="submit">${t('decline')}</button>${button('close','outline','data-close')}
  </form>`;
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove());
  const form = $('form', dialog);
  $('[data-close]', form).onclick = () => dialog.close();
  form.onsubmit = async (event) => {
    event.preventDefault();
    const submit = $('[type=submit]', form);
    submit.disabled = true;
    try {
      await api('/api/owner/bookings/' + row.id, { action:'decline', reason:form.elements.reason.value });
      dialog.close();
      filterTime = 'all';
      await loadDashboard(t('done'));
    } catch (error) { textStatus($('.form-message', form), t(error.message), true); }
    finally { submit.disabled = false; }
  };
  dialog.showModal();
}

function appointmentDialog(row) {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby','dialog-title');
  let minute = null;
  let requests = 0;
  dialog.innerHTML = `<h3 id="dialog-title">${t(row ? 'move' : 'add')}</h3><form class="form-grid">
    ${row ? '' : `<label class="field field-wide"><span>${t('service')}</span><select name="service" required>${serviceOptions('')}</select></label>`}
    <label class="field field-wide"><span>${t('date')}</span>${dateInput(row?.service_date)}</label>
    <fieldset class="field-wide"><legend>${t('slot')}</legend><div data-slots aria-live="polite"></div></fieldset>
    ${row ? '' : `<label class="field"><span>${t('name')}</span><input name="name" minlength="2" maxlength="100" required></label>
    <label class="field"><span>${t('channel')}</span><select name="channel">${labelOptions([['email',t('email')],['sms',t('sms')]],'email')}</select></label>
    <label class="field"><span data-contact-label></span><input name="contact" required></label>
    <label class="field"><span>${t('appointmentLanguage')}</span><select name="lang">${labelOptions([['fr','Français'],['en','English']],language)}</select></label>`}
    ${feedback}<button class="button lime" type="submit">${t('save')}</button>${button('close','outline','data-close')}
  </form>`;
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove());
  $('[data-close]', dialog).onclick = () => dialog.close();
  const form = $('form', dialog);
  if (!row) {
    contactField(form);
    form.elements.channel.onchange = () => contactField(form);
  }
  const update = () => {
    const number = ++requests;
    return renderSlots($('[data-slots]', form), form.elements.date.value, minute, (value) => { minute = value; }, () => number === requests);
  };
  form.elements.date.onchange = () => { minute = null; update(); };
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (minute === null) { textStatus($('.form-message',form),t('invalidTime'),true); return; }
    const save = $('[type=submit]', form);
    save.disabled = true;
    try {
      const data = { ...Object.fromEntries(new FormData(form)), minute };
      await api('/api/owner/bookings' + (row ? '/' + row.id : ''), row ? { ...data, action:'move' } : data);
      dialog.close();
      filterTime = 'active';
      filterStatus = 'all';
      await loadDashboard(t('saved'));
    } catch (error) { textStatus($('.form-message', form), t(error.message), true); }
    finally { save.disabled = false; }
  };
  dialog.showModal();
  update();
}

function hoursForm(item, label) {
  const closed = item.opens === item.closes;
  return `<form class="hours-row" data-key="${esc(item.day_key)}">
    <strong>${esc(label)}</strong>
    <label class="field"><span>${t('opening')}</span><select name="opens" ${closed ? 'disabled' : ''}>${clockOptions(closed ? 510 : item.opens)}</select></label>
    <label class="field"><span>${t('closing')}</span><select name="closes" ${closed ? 'disabled' : ''}>${clockOptions(closed ? 1080 : item.closes, true)}</select></label>
    <label class="check-field"><input name="closed" type="checkbox" ${closed ? 'checked' : ''}>${t('shopClosed')}</label>
    <button class="button outline" type="submit">${t('save')}</button>
  </form>`;
}

function renderHours() {
  const view = $('#view', main);
  const weekDay = new Intl.DateTimeFormat(locale(), { weekday:'long', timeZone:'UTC' });
  const weekOrder = [1,2,3,4,5,6,0];
  const sorted = weekOrder.map((day) => dashboard.week.find((item) => Number(item.day_key) === day));
  view.innerHTML = `<section class="panel"><h3>${t('weekly')}</h3><p class="note">${t('ownerHoursNote')}</p>
    <div class="hours-list">${sorted.map((item) => hoursForm(item, weekDay.format(new Date(Date.UTC(2026,0,4 + Number(item.day_key)))))).join('')}</div>
    <h3>${t('exceptions')}</h3><div class="hours-list">${dashboard.exceptions.map((item) => hoursForm(item, dayText(item.day_key)) +
      `<div><button class="button danger" type="button" data-remove="${esc(item.day_key)}">${t('remove')} · ${dayText(item.day_key)}</button></div>`).join('')}</div>
    <form class="toolbar" id="new-exception"><label class="field"><span>${t('date')}</span>${dateInput('')}</label><button class="button lime" type="submit">${t('addException')}</button></form>
  </section>`;
  $$('.hours-row',view).forEach((form) => {
    form.elements.closed.onchange = () => { form.elements.opens.disabled = form.elements.closes.disabled = form.elements.closed.checked; };
    form.onsubmit = async (event) => {
      event.preventDefault();
      const closed = form.elements.closed.checked;
      try {
        await api('/api/owner/hours', { key:form.dataset.key, opens:closed ? 0 : Number(form.elements.opens.value), closes:closed ? 0 : Number(form.elements.closes.value) });
        await loadDashboard(t('saved'));
      } catch (error) { report(error); }
    };
  });
  $$('[data-remove]', view).forEach((control) => { control.onclick = async () => {
    try { await api('/api/owner/hours', { key:control.dataset.remove, reset:true }); await loadDashboard(t('saved')); }
    catch (error) { report(error); }
  }; });
  $('#new-exception').onsubmit = async (event) => {
    event.preventDefault();
    const key = event.target.elements.date.value;
    if (dashboard.exceptions.some((item) => item.day_key === key)) {
      const existing = `[data-key="${key}"]`;
      $(existing,view)?.querySelector('select:not([disabled]), input').focus();
      return;
    }
    dashboard.exceptions.push({ day_key:key, opens:510, closes:1080 });
    renderHours();
    $(`[data-key="${key}"] select`, view).focus();
  };
}

async function render() {
  translate();
  if (!settings) return;
  if (isAdmin || trackId) {
    $('#home').hidden = true;
    main.hidden = false;
    if (isAdmin) await renderAdmin();
    else await tracking();
    return;
  }
  publicContent();
  renderBooking();
}

$$('[data-lang]').forEach((click) => click.addEventListener('click', async () => {
  readDraft();
  language = click.dataset.lang;
  try { localStorage.setItem('yzr-language', language); } catch {}
  try { await render(); } catch (error) { report(error); }
}));

translate();
try {
  settings = await api('/api/config');
  await render();
} catch (error) {
  if (isAdmin || trackId) {
    $('#home').hidden = true;
    main.hidden = false;
    pageTitle(isAdmin ? 'ownerAccess' : 'trackingTitle');
    report(error);
  } else {
    bookingPanel.innerHTML = `<p class="form-message error">${t(error.message)}</p>`;
  }
}

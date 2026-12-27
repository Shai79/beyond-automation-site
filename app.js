const $ = (s, p = document) => p.querySelector(s);
function animatePath() {
  const path = document.querySelector('.path');
  if (!path) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    path.classList.add('is-shown');
    return;
  }
  const show = () => path.classList.add('is-playing');
  if (!('IntersectionObserver' in window)) { show(); return; }
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    show();
    observer.disconnect();
  }, { threshold: 0.35 });
  observer.observe(path);
}
function drawHomeMark() {
 const art = $('.hero-brand-art');
 if (!art) return;
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const narrow = matchMedia('(max-width: 760px)').matches;
 if (reduce || narrow) return;
 art.classList.add('is-drawing');
 const coral = new Image(), order = new Image();
 let pending = 2, failed = false;
 const fail = () => { if (failed) return; failed = true; art.classList.remove('is-drawing'); };
 const ready = () => { if (failed || --pending) return; sweepMark(art, coral, order); };
 for (const [img, src] of [[coral, '/assets/mark.png?v=7'], [order, '/assets/mark.png?v=7']]) {
  img.onload = ready; img.onerror = fail; img.src = src;
 }
}
function sweepMark(art, coral, order) {
 const w = 547, h = 485;
 const canvas = document.createElement('canvas');
 canvas.className = 'mark-draw'; canvas.width = w; canvas.height = h;
 art.appendChild(canvas);
 const ctx = canvas.getContext('2d');
 const scratch = document.createElement('canvas');
 scratch.width = w; scratch.height = h;
 const sctx = scratch.getContext('2d', {willReadFrequently: true});
 sctx.drawImage(coral, 0, 0);
 const coralPx = sctx.getImageData(0, 0, w, h).data;
 sctx.drawImage(order, 0, 0);
 const orderPx = sctx.getImageData(0, 0, w, h).data;
 const frame = sctx.createImageData(w, h);
 const out = frame.data;
 const indexes = [];
 for (let i = 0; i < orderPx.length; i += 4) if (orderPx[i]) indexes.push(i);
 const duration = 1600, delay = 360, feather = 22;
 const start = performance.now() + delay;
 const tick = now => {
  if (now < start) { requestAnimationFrame(tick); return; }
  const p = Math.min(1, (now - start) / duration);
  const thresh = (1 - Math.pow(1 - p, 3)) * 255;
  out.fill(0);
  for (const i of indexes) {
   const delta = thresh - orderPx[i];
   const alpha = coralPx[i + 3];
   if (delta <= 0 || !alpha) continue;
   out[i] = coralPx[i]; out[i + 1] = coralPx[i + 1]; out[i + 2] = coralPx[i + 2];
   out[i + 3] = delta >= feather ? alpha : Math.round(alpha * delta / feather);
  }
  sctx.putImageData(frame, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(scratch, 0, 0);
  if (p < 1) requestAnimationFrame(tick);
  else { art.classList.remove('is-drawing'); canvas.remove(); }
 };
 requestAnimationFrame(tick);
}
const icons = {
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
 people:'<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v3"/>',
 file:'<path d="M14 2H5v20h14V7zM14 2v6h5M8 12h8m-8 4h6"/>',
 chart:'<path d="M4 20V13h4v7zm6 0V8h4v12zm6 0V3h4v17z"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18M7 15h2m6 0h2m-10 3h2"/>',
 invoice:'<path d="M14 2H5v20h14V7zM14 2v6h5M14 12c-4-3-5 1-3 3l-1 3h5m-6-3h5"/>',
 code:'<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9 8a3 3 0 1 1 4 3c-1 1-1 1-1 3m0 3v1"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
 phone:'<path d="M8 3h3l1.5 4-2 1a12 12 0 0 0 5.5 5.5l1-2 4 1.5V16a2 2 0 0 1-2 2A15 15 0 0 1 6 5a2 2 0 0 1 2-2"/>',
 layers:'<path d="m12 2 10 6-10 6L2 8zm-10 11 10 6 10-6M2 18l10 5 10-5"/>',
 shield:'<path d="m12 2 9 4v6c0 5-6 9-9 10-3-1-9-5-9-10V6zM7 12l3 3 7-7"/>',
 video:'<rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-4v12l-6-4"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 handshake:'<path d="m2 9 5-5 5 2 5-2 5 5-6 10-3 2-7-5zm5-5 5 2-4 5 3 2 4-3 5 6M2 9l4 7m13-1-6-5"/>',
 star:'<path d="m12 3 2.6 5.4 6 .8-4.3 4.2 1 5.9L12 16.8 6.7 19.3l1-5.9L3.4 9.2l6-.8z"/>',
 chat:'<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
 pen:'<path d="M14 4 20 10 8 22H2v-6zM14 4l2-2 4 4-2 2"/>',
 bell:'<path d="M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
 clipboard:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4.5h6V3H9zM8 10h8M8 14h6"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M13 10h5M13 14h4"/>',
 link:'<path d="M9 12a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 6l-1 1M15 12a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6-6l1-1"/>',
 search:'<circle cx="10" cy="10" r="6"/><path d="m20 20-4.2-4.2"/>',
 puzzle:'<path d="M8 4h3a2 2 0 1 0 4 0h3v4a2 2 0 1 1 0 4v3h-4a2 2 0 1 0-4 0H4v-3a2 2 0 1 1 0-4V4z"/>'
};
const icon = (name, cls='') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.code}</svg>`;
const serviceGroups = [
 ['Getting in touch', [
  ['calls','phone','Answer all calls 24/7','An agent answers the call, books or reschedules the appointment, sends a confirmation, and updates your calendar.'],
  ['enquiries','chat','Reply on WhatsApp, email and the website','An agent answers the enquiry in your wording, on the channel they used, while they are still waiting.'],
  ['reminders','bell','Send the reminder','A reminder goes out before the appointment. If the customer moves it, the diary updates.'],
  ['reviews','star','Ask for the review','After the job is finished, a message asks the customer for a review.']
 ]],
 ['The administration', [
  ['quotes','pen','Draft the quote','A quote is built from your prices and left for you to check before anyone sends it.'],
  ['invoices','invoice','Chase the invoice','A polite reminder goes out for an unpaid invoice, and it stops as soon as that invoice is paid.'],
  ['documents','file','Read and file the paperwork','A form or invoice is read, anything missing is marked, and the document is filed.'],
  ['reporting','chart','A report from the numbers you keep','The spreadsheets and records you already have are turned into one plain report.']
 ]],
 ['The working day', [
  ['crm','card','One record for each customer','Each person’s name, how to reach them, the last conversation, and the next step sit in one place your team can open.'],
  ['management','clipboard','Jobs, shifts and today’s tasks','Jobs, who is on shift, and the tasks for today stay in one list the team can follow.'],
  ['workflows','link','Connect the software you already use','The inbox, diary, spreadsheets and accounts you already pay for pass a detail across, so it is typed once.'],
  ['prospects','search','People who may need your work','People who may need the business are found, with a way to reach them, and kept next to the customers you already know.']
 ]]
];
const shaped = ['shaped','puzzle','Built around your own job','An automation made for a job the other tools do not cover, around the way your team already works.'];
const services = [...serviceGroups.flatMap(([,items]) => items), shaped, ['unsure','help','Not sure yet','Tell us about your day-to-day work and we’ll explore it together.']];
const legacyServiceIds = {email:'enquiries',reception:'calls',leads:'prospects',scheduling:'reminders',bespoke:'shaped'};
const currentServiceId = id => legacyServiceIds[id] || id;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let servicesHeading = 'Turning AI into Real Business Value';
let servicesLead = 'We Create Tools That:';
function applyServiceWriting(text) {
 const blocks = new Map();
 let id = '', headline = '', body = [];
 const save = () => { if (id) blocks.set(id, {headline, line: body.join(' ').replace(/\s+/g, ' ').trim()}); };
 for (const raw of String(text).split(/\r?\n/)) {
  const line = raw.trim();
  const tag = line.match(/^\[([a-z0-9-]+)\]$/i);
  if (tag) { save(); id = tag[1].toLowerCase(); headline = ''; body = []; continue; }
  if (!id || !line) continue;
  if (!headline) headline = line;
  else body.push(line);
 }
 save();
 if (blocks.get('heading')?.headline) servicesHeading = blocks.get('heading').headline;
 if (blocks.get('lead')?.headline) servicesLead = blocks.get('lead').headline;
 for (const item of services) {
  const next = blocks.get(item[0]);
  if (!next) continue;
  if (next.headline) item[2] = next.headline;
  if (next.line) item[3] = next.line;
 }
}
let reviewsHeading = '';
let reviewsNote = '';
const reviews = {
 luca: {name: 'Luca', business: 'Form & Function Training', paragraphs: [
  'Between clients, I was always on my phone. I’d book someone in, send them a reminder, then dig around for their training plan five minutes before they walked through the door.',
  'Now the system does all of that for me. It books the session and sends a reminder to me and to the client. Before they arrive, it sends me their training plan, so I’ve got it ready.',
  'It saves me an hour or two a day. I don’t worry about the admin anymore, and I spend that time on the person standing in front of me.']},
 shona: {name: 'Shona', business: 'Shona’s Chair', paragraphs: [
  'The admin was eating my day. Who’s on the morning shift, who’s covering for who, and what we’re about to run out of.',
  'The team came to the shop and spent time with us. They watched me with clients, saw how I work with my staff, and checked every station. Then they came back with a report showing which jobs a bot could take off my hands.',
  'Now I’ve got a rota that sorts itself out, and a supply checker that tells me what’s running low before we run out.',
  'Could I have bought something online for a bit cheaper? Probably. But it wouldn’t have fitted my shop. The team at Solved by Automation built the tool around our needs and how we actually work.',
  'I also joined Solved by Automation’s maintenance plan. They keep it running, and they keep improving it as the shop changes.']},
 jason: {name: 'Jason', business: 'Pennington Grey LLP', paragraphs: [
  'This Christmas I gave my paralegal the best present she’s ever had from me. Her words, not mine. And it wasn’t the hamper.',
  'She’d been doing two jobs, the legal work and all my admin. Letters, diaries, chasing clients. Now the admin almost runs itself, and she’s got much more time to work on cases.',
  'I’ll admit I fought it. I’m a few years from retiring, and I thought this sort of thing wasn’t for me. Turns out it’s easier than my phone.',
  'I should have done it sooner.']}
};
function applyReviews(text) {
 const found = new Map();
 let id = '', lines = [];
 const save = () => { if (id) found.set(id, lines); };
 for (const raw of String(text).split(/\r?\n/)) {
  const line = raw.trim();
  const tag = line.match(/^\[([a-z0-9-]+)\]$/i);
  if (tag) { save(); id = tag[1].toLowerCase(); lines = []; continue; }
  if (id && line) lines.push(line);
 }
 save();
 if (found.get('heading')?.[0]) reviewsHeading = found.get('heading')[0];
 if (found.get('note')?.[0]) reviewsNote = found.get('note')[0];
 for (const key of Object.keys(reviews)) {
  const block = found.get(key);
  if (!block) continue;
  const name = block.find(l => /^Name:/i.test(l));
  const business = block.find(l => /^Business:/i.test(l));
  const paragraphs = block.filter(l => !/^(Name|Business):/i.test(l));
  if (name) reviews[key].name = name.replace(/^Name:\s*/i, '');
  if (business) reviews[key].business = business.replace(/^Business:\s*/i, '');
  if (paragraphs.length) reviews[key].paragraphs = paragraphs;
 }
}
function reviewsSection() {
 const people = [['luca', '/assets/luca.jpg?v=2'], ['shona', '/assets/shona.jpg?v=3'], ['jason', '/assets/jason.jpg?v=4']];
 return `<section class="section quotes"><div class="container">${reviewsHeading || reviewsNote ? `<div class="section-heading">${reviewsHeading ? `<h2>${esc(reviewsHeading)}</h2>` : ''}${reviewsNote ? `<p>${esc(reviewsNote)}</p>` : ''}</div>` : ''}<div class="quote-grid">${people.map(([key, src]) => { const r = reviews[key]; return `<blockquote><img class="quote-face" src="${src}" width="84" height="84" alt=""><div class="quote-text">${r.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}</div><p class="quote-by"><span>${esc(r.name)}</span>${esc(r.business)}</p></blockquote>`; }).join('')}</div></div></section>`;
}
let config = {preview: true, schedulingConnected: false};
try {config = await (await fetch('/site-config.json')).json();} catch {}
try {
 const writing = await (await fetch('/service-writing.txt', {cache: 'no-store'})).text();
 if (writing && !writing.trim().startsWith('<')) applyServiceWriting(writing);
} catch {}
try {
 const reviewText = await (await fetch('/reviews.txt', {cache: 'no-store'})).text();
 if (reviewText && !reviewText.trim().startsWith('<')) applyReviews(reviewText);
} catch {}
const route = location.pathname.replace(/\/$/, '') || '/';
if (route === '/services') location.replace('/');
const logo = `<div id="header-emblem-host" class="header-emblem-host" aria-hidden="true"></div>`;
const header = `<header class="site-header"><div class="site-header-inner"><span class="crosshair site-crosshair site-crosshair-left" aria-hidden="true"></span><span class="crosshair site-crosshair site-crosshair-right" aria-hidden="true"></span><a href="/" class="site-brand" aria-label="Solved by Automation home">${logo}</a><nav class="site-nav" aria-label="Primary navigation"><button type="button" data-nav-target="AI Solutions" class="nav-item">AI Solutions</button><button type="button" data-nav-target="Build a POC" class="nav-item">Build a POC</button><button type="button" data-nav-target="Custom Systems" class="nav-item">Custom Systems</button><button type="button" data-nav-target="Projects" class="nav-item">Projects</button><a href="/explainers" class="nav-item nav-link"${route === '/explainers' ? ' aria-current="page"' : ''}>Explainers</a></nav><div class="site-header-actions"><div class="site-clock-wrap"><span class="site-clock-dot"></span><span id="london-time-desktop" class="site-clock">LDN --:--:-- GMT</span></div><button type="button" data-open-modal="true" class="site-cta">Book your free consultation</button><button type="button" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Toggle navigation menu" class="site-menu-toggle"><svg id="icon-hamburger" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg><svg id="icon-close" class="hidden" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg></button></div></div><div id="mobile-drawer" class="site-mobile-drawer hidden"><div class="site-mobile-drawer-inner"><button type="button" data-nav-target="AI Solutions" class="site-mobile-link">AI Solutions</button><button type="button" data-nav-target="Build a POC" class="site-mobile-link">Build a POC</button><button type="button" data-nav-target="Custom Systems" class="site-mobile-link">Custom Systems</button><button type="button" data-nav-target="Projects" class="site-mobile-link">Projects</button><a href="/explainers" class="site-mobile-link">Explainers</a><div class="site-mobile-meta"><div class="site-clock-wrap site-clock-wrap-mobile"><span class="site-clock-dot"></span><span id="london-time-mobile" class="site-clock">LDN --:--:-- GMT</span></div><button type="button" data-open-modal="true" class="site-cta site-cta-mobile">Book your free consultation</button></div></div></div></header>`;
const modalUi = `<div id="consultation-modal" class="consult-modal hidden" role="dialog" aria-modal="true" aria-labelledby="modal-heading"><div id="modal-backdrop" class="consult-modal-backdrop"></div><div class="consult-modal-panel"><div class="consult-modal-hairline"></div><div class="consult-modal-head"><div><span class="consult-modal-kicker">Free Initial Consultation</span><h2 id="modal-heading">Start with a free conversation</h2><p>Tell us what’s slowing your business down or what you want to build.</p></div><button type="button" id="modal-close-btn" class="consult-modal-close" aria-label="Close consultation modal"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg></button></div><form id="booking-form" class="consult-form"><div><label class="consult-label">Meeting Format</label><div class="consult-format-grid"><button type="button" data-meeting-format="Meet in London" class="format-choice is-active"><span class="format-dot"></span>Meet in London</button><button type="button" data-meeting-format="Meet Online" class="format-choice"><span class="format-dot"></span>Meet Online</button></div></div><div class="consult-grid"><label><span class="consult-label">Name</span><input id="input-name" type="text" required placeholder="Alex Morgan"></label><label><span class="consult-label">Work Email</span><input id="input-email" type="email" required placeholder="alex@company.co.uk"></label></div><label><span class="consult-label">Company</span><input id="input-company" type="text" placeholder="Company or organisation name"></label><label><span class="consult-label">Project Brief</span><textarea id="input-goal" rows="3" placeholder="e.g. Voice AI agent for bookings, building a rapid POC, or custom CRM automation..."></textarea></label><div class="consult-form-row"><span class="consult-note">Preview only. No email is sent from this modal.</span><button type="submit" class="consult-submit">Preview this enquiry<span>→</span></button></div></form><div id="booking-confirmation" class="consult-confirmation hidden"><div class="consult-confirmation-badge"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div><div><span class="consult-modal-kicker">Preview only</span><h3>Nothing has been sent</h3><p id="confirmation-details">This form does not send messages yet and no booking has been made. Please use the Contact page to get in touch.</p></div><button type="button" id="modal-done-btn" class="consult-done">Close</button></div></div></div><div id="nav-toast" class="nav-toast"><div class="nav-toast-inner"><span class="nav-toast-dot"></span><span id="nav-toast-text" aria-live="polite"></span></div></div>`;
const footer = `<footer><div class="container footer-inner"><a class="brand" href="/" aria-label="Solved by Automation home"><span>Solved by<br>Automation</span></a><div class="footer-links"><a href="/sign-shops">Sign shops</a><a href="/salon-booking">Salons</a><a href="/privacy">Privacy</a><a href="/terms">Terms &amp; conditions</a><a href="/contact">Contact us</a><a href="/cookies">Cookies</a></div><p>© ${new Date().getFullYear()} Solved by Automation, part of <a href="https://beyondreel.ai/">BeyondReel</a>.</p></div></footer>`;
const cta = `<section class="container"><div class="cta-strip">${icon('calendar')}<div><h2>Let’s explore what automation can do for your business.</h2><p>Start with a free 30-minute phone call. No obligation.</p></div><a class="button" href="/book">Book a Consultation</a></div></section>`;
const wave = `<div class="wave-art" aria-hidden="true">${Array.from({length:15},(_,i)=>`<i class="wave w${i}"></i>`).join('')}</div>`;
const hero = (eyebrow, title, text, extra='') => `<section class="page-hero">${wave}<div class="container"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1>${text ? `<p class="hero-copy">${text}</p>` : ''}${extra}</div></section>`;
const topHero = (eyebrow, title, text = '', extra = '') => `<section class="top-hero case-hero"><div class="hero-field" aria-hidden="true"></div><img class="top-hero-mark" src="/assets/mark.png?v=7" alt="" width="547" height="485"><div class="wide case-hero-inner"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1>${text ? `<p class="top-hero-text">${text}</p>` : ''}${extra}</div></div></section>`;
const buttons = `<div class="button-row"><a class="button" href="/book">Book a Consultation</a></div>`;
const wa = (time, thread) => `<div class="phone wa"><div class="wa-bar"><span class="wa-avatar" aria-hidden="true"></span><span class="wa-who"><strong>Bookings</strong><small>official channel</small></span><span>${time}</span></div><div class="chat-screen">${thread}</div><div class="wa-compose" aria-hidden="true"><span>Message</span></div></div>`;
const weekPlaybackData = {
 tue: {
  label: 'Tue 21:14 · Missed call while with a client',
  kicker: 'ANSWERING · TUESDAY 21:14',
  title: 'Stays with the client in the room.',
  summary: 'Phone rings in the locker room. Four rings later, the system answers, checks live calendar space, and sends a clear SMS.',
  phone: `<div class="phone"><p class="phone-top"><span>21:14</span><span>Mobile</span></p><p class="phone-status">Incoming call</p><p class="phone-quote">“Have you got anything after work this week?”</p><div class="phone-text"><p class="phone-status">SMS · 21:16</p><p>You’re booked for Thursday at 7:00. Reply C to change it.</p></div></div>`,
  trace: [
   ['21:14:04', 'Call unanswered after 4 rings · Number checked against active clients'],
   ['21:14:11', 'Read live diary: offered Thu 19:00 & Fri 18:30 (buffer rules applied)'],
   ['21:15:48', 'Thu 19:00 selected · Duplicate slot check passed'],
   ['21:16:02', 'SMS confirmation sent · Customer record updated with timestamp']
  ]
 },
 wed: {
  label: 'Wed 18:02 · Rescheduled on WhatsApp',
  kicker: 'WHATSAPP · WEDNESDAY 18:02',
  title: 'Thursday moves. The reminder still goes.',
  summary: 'Client asks to switch days. The old slot stays protected until the new one is picked, so double-bookings cannot sneak in.',
  phone: wa('18:02', `<p class="bubble in">Can I move Thursday? Something’s come up.</p><p class="bubble out">Friday at 6:30 is free. Thursday at 7:00 can stay. Which do you want?</p><p class="bubble in">Friday 6:30 please.</p><p class="bubble out">Friday at 6:30 is yours. I’ll remind you tomorrow evening.</p><p class="bubble-time">Thursday 18:00 · Reminder</p><p class="bubble out">See you tomorrow at 6:30. Reply if you can’t make it.</p><p class="bubble in">I’ll be there.</p>`),
  trace: [
   ['18:02:09', 'Inbound message matched to open booking #BK-408 (Thu 19:00)'],
   ['18:02:14', 'Held Thu 19:00 locked until customer confirmed Fri 18:30'],
   ['18:03:01', 'Atomic swap: Fri 18:30 booked, Thu 19:00 opened cleanly'],
   ['Thu 18:00', '24h reminder sent on official API · Client reply logged']
  ]
 },
 fri: {
  label: 'Fri 18:40 · Session ends, next week booked',
  kicker: 'WHATSAPP · FRIDAY 18:40',
  title: 'The session ends. Next week is agreed.',
  summary: 'As Friday wraps up, the same slot next week is offered cleanly and logged straight into both diaries.',
  phone: wa('18:40', `<p class="bubble out">Same time next week is free if you want it.</p><p class="bubble in">Yes, book me in.</p><p class="bubble out">Friday at 6:30 next week is yours. I’ll send the usual reminder the evening before.</p>`),
  trace: [
   ['18:40:00', 'Session marked complete in calendar · Client history verified'],
   ['18:40:06', 'Checked next Friday 18:30 availability & travel rules'],
   ['18:41:22', 'Client confirmed · Next Friday booked and reminder queued'],
   ['18:41:23', 'Plain-English summary added to daily digest for the owner']
  ]
 }
};
const homeFaqs = [
 ['What happens when the AI is unsure or an unusual case appears?', 'Every workflow has clear boundaries. When a message is ambiguous, a form is missing fields, or wording needs judgement, the system pauses that item and routes a crisp summary straight to a named person in your team.'],
 ['Who owns the workflows, code and third-party accounts?', 'You do. Telephony, WhatsApp Business, email, calendar and automation accounts sit in your business name. At handover you receive access, documentation and a clean plain-English summary of how everything connects.'],
 ['How do you stop quotes, invoices or bookings going wrong?', 'Outbound money, quotes and sensitive client replies sit behind human approval buttons until you trust a narrow rule. Duplicate protection ensures automated email link scanners or repeat clicks cannot trigger an action twice.'],
 ['What happens when WhatsApp, our calendar or accounting software changes?', 'We build on official APIs rather than brittle browser hacks, keep email or SMS fallbacks ready if a channel stalls, and verify builds with a software engineer before launch. Every project starts with a year of technical advice and one included update, with optional ongoing care as your tools evolve.'],
 ['Do we need to replace the software our team already uses?', 'No. We connect the inbox, calendar, spreadsheets, CRM and accounting packages your team already opens every day, including the custom columns and informal workarounds nobody wrote down.']
];
const moment = (title, text) => `<article class="story-moment" data-moment><h3>${title}</h3><p>${text}</p></article>`;
const projectStory = (title, challenge, solution, result, after = '') => `<article class="story-project" data-guide>
 <h3 class="story-project-title" data-moment>${title}</h3>
 <div class="story-project-beats">
  <div class="story-beat" data-moment><h4>The challenge</h4><p>${challenge}</p></div>
  <div class="story-beat" data-moment><h4>The solution</h4><p>${solution}</p></div>
  <div class="story-beat story-beat-result" data-moment><h4>The result</h4><p>${result}</p></div>
 </div>
 ${after}
</article>`;
const serviceNote = (title, text, label, kind) => `<article class="service-note"><div class="service-note-top"><span class="service-note-square" aria-hidden="true"></span><span class="service-note-tag">${label}</span></div><h3>${title}</h3><div class="service-note-body"><div class="service-note-visual note-visual-${kind}" aria-hidden="true"></div><div class="service-note-copy"><p>${text}</p></div></div></article>`;
const projectsList = [
 {title:'Booking Automation for a Thai Massage Business', short:'Thai massage bookings', demo:'booking', challenge:'A large Thai massage business in London, with 10 treatment rooms, had used an online booking system for years. Many of its older customers still preferred to book by phone or WhatsApp. The business employed two receptionists in shifts to handle bookings from 8am to 8pm.', solution:'Using hours of recorded customer calls provided by the client, Solved by Automation developed a voice bot to answer calls and book appointments. We also built a WhatsApp chatbot. Both bots connect directly to the business’s booking system.', result:'The business no longer needs the two receptionists to manage bookings, saving the cost of two salaries each month and removing the need to staff reception throughout the day.', cta:true},
 {title:'Helping a Dropshipping Business Regain Its Competitive Edge', short:'Dropshipping', demo:'dropship', challenge:'After 10 years in business, this established dropshipping retailer had built a large e-commerce operation with strong, stable revenues. But newer, more technology-focused competitors began using automation to find lower-cost products faster.', solution:'Solved by Automation researched the market and analysed the client’s competitors. We then built an advanced custom scraper and supporting infrastructure to automate product discovery and help the client respond more effectively to changes in the market.', result:'The new system helped the client regain its competitive edge and supported further business growth.'},
 {title:'Custom CRM for a Large Estate Agency', short:'Estate agency CRM', demo:'crm', challenge:'A large estate agency needed a CRM tailored to the way its teams manage leads, clients and property enquiries.', solution:'Solved by Automation designed and built a custom CRM around the agency’s requirements, bringing key customer and business information into one place.', result:'The agency gained a system shaped around its operations and a clearer way to manage customer relationships and business activity.'},
 {title:'Automated Student Attendance for a Large College', short:'College attendance', demo:'attendance', challenge:'A large college had frequent gaps in its attendance records. Teachers did not always record every student present in class, despite repeated reminders from management.', solution:'After assessing the college’s attendance process, Solved by Automation developed a facial recognition system that identifies students and records their attendance in the college’s system.', result:'Attendance was recorded more consistently, reducing the gaps caused by missed manual roll calls and giving the college a clearer record of who was in class.'}
];
const projectDemo = {
 booking: `<div class="pd pd-booking"><div class="pd-panel pd-call"><p class="pd-label">Incoming call · Voice bot</p><div class="pd-wave">${Array.from({length: 30}, (_, i) => `<span data-wd="${(i * 0.03).toFixed(2)}"></span>`).join('')}</div><p class="pd-line pd-line-1"><b>Caller</b>Can I book a massage on Friday?</p><p class="pd-line pd-line-2"><b>Bot</b>Friday at 06:30 is free. Shall I book it?</p><p class="pd-line pd-line-3"><b>Caller</b>Yes, please.</p></div><div class="pd-panel pd-diary"><p class="pd-label">Booking system</p><ul class="pd-slots"><li><span>06:00</span><span class="pd-state">Free</span></li><li class="pd-slot-book"><span>06:30</span><span class="pd-state"><span class="pd-free">Free</span><span class="pd-booked">Booked</span></span></li><li><span>07:00</span><span class="pd-state">Free</span></li></ul><p class="pd-wa">WhatsApp: Friday 06:30 is confirmed.</p></div></div>`,
 dropship: `<div class="pd pd-drop"><div class="pd-panel"><p class="pd-label">Supplier scan</p><div class="pd-bar"><span></span></div><ul class="pd-rows"><li><span>Item 0412</span><span>£14.20</span><span></span></li><li><span>Item 0977</span><span>£9.80</span><span></span></li><li class="pd-hit"><span>Item 1103</span><span>£6.45</span><em class="pd-tag">Lower cost</em></li><li><span>Item 1290</span><span>£11.10</span><span></span></li><li class="pd-hit pd-hit-2"><span>Item 1358</span><span>£5.95</span><em class="pd-tag">Lower cost</em></li></ul></div><div class="pd-panel"><p class="pd-label">Market response</p><div class="pd-bars">${[38, 52, 46, 64, 58, 74, 70, 88].map((h, n) => `<span data-h="${h}" data-i="${n}"></span>`).join('')}</div></div></div>`,
 crm: `<div class="pd pd-crm"><div class="pd-crm-top" role="tablist" aria-label="CRM views">${['Leads', 'Clients', 'Enquiries'].map((t, i) => `<button type="button" role="tab" class="pd-tab${i === 0 ? ' is-on' : ''}" id="crm-tab-${i}" aria-selected="${i === 0}" aria-controls="crm-view-${i}" tabindex="${i === 0 ? 0 : -1}">${t}</button>`).join('')}</div><div class="pd-view pd-board" id="crm-view-0" role="tabpanel" aria-labelledby="crm-tab-0"><div class="pd-col"><p>New enquiry</p><div class="pd-card">2-bed flat, Hackney</div><div class="pd-card">Studio, Camden</div></div><div class="pd-col"><p>Viewing booked</p><div class="pd-card">3-bed house, Islington</div><div class="pd-card pd-card-move">Flat, Clapham</div></div><div class="pd-col"><p>Offer made</p><div class="pd-card">1-bed, Greenwich</div></div><div class="pd-col"><p>Completed</p><div class="pd-card pd-card-done">Maisonette, Kew</div></div></div><div class="pd-view pd-list" id="crm-view-1" role="tabpanel" aria-labelledby="crm-tab-1" hidden><ul><li class="pd-list-head"><span>Client</span><span>Looking for</span><span>Stage</span></li><li><span>Client 0142</span><span>2-bed flat, Hackney</span><em>New enquiry</em></li><li><span>Client 0151</span><span>3-bed house, Islington</span><em>Viewing booked</em></li><li><span>Client 0163</span><span>Flat, Clapham</span><em>Offer made</em></li><li><span>Client 0170</span><span>Maisonette, Kew</span><em>Completed</em></li></ul></div><div class="pd-view pd-list" id="crm-view-2" role="tabpanel" aria-labelledby="crm-tab-2" hidden><ul><li class="pd-list-head"><span>Source</span><span>Enquiry</span><span>Status</span></li><li><span>Website form</span><span>Studio, Camden: is it still available?</span><em>New</em></li><li><span>Phone</span><span>2-bed flat, Hackney: request a viewing</span><em>Assigned</em></li><li><span>Email</span><span>Flat, Clapham: offer details</span><em>Replied</em></li><li><span>Website form</span><span>1-bed, Greenwich: arrange a survey</span><em>Replied</em></li></ul></div></div>`,
 attendance: `<div class="pd pd-att"><div class="pd-panel pd-room"><p class="pd-label">Classroom camera</p><div class="pd-grid">${Array.from({length: 12}, (_, i) => `<div class="pd-seat" data-c="${i % 6}"><i></i><span>Student ${String(i + 1).padStart(2, '0')}</span><b>Present</b></div>`).join('')}</div><div class="pd-scanner"></div></div><div class="pd-panel pd-record"><p class="pd-label">Attendance record</p><p class="pd-count">Recorded <strong>12</strong> of 12</p><p class="pd-note">Students are identified as they sit down and logged in the college system.</p></div></div>`
};
const projectSlide = (p, i) => `<article class="proj-slide${i === 0 ? ' is-active' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${projectsList.length}: ${p.title}" data-proj-slide="${i}"${i === 0 ? '' : ' inert'}>
 <h3 class="proj-title">${p.title}</h3>
 <div class="proj-demo"${p.demo === 'crm' ? ' role="group" aria-label="Illustrative CRM demo"' : ' aria-hidden="true"'}><span class="proj-demo-tag">Illustrative demo</span>${projectDemo[p.demo]}</div>
 <div class="proj-beats">
  <div class="proj-beat"><h4>The challenge</h4><p>${p.challenge}</p></div>
  <div class="proj-beat"><h4>The solution</h4><p>${p.solution}</p></div>
  <div class="proj-beat"><h4>The result</h4><p>${p.result}</p></div>
 </div>
 ${p.cta ? `<div class="proj-cta"><p>Looking to automate customer bookings? Book your free consultation in London or online.</p><a class="proj-cta-btn" href="/book">Talk to us for free</a></div>` : ''}
</article>`;
const selectedProjectsSection = `<section class="projects-scene" id="selected-projects" data-stage="selected-projects" aria-labelledby="selected-projects-heading">
 <div class="projects-inner">
  <p class="poc-kicker"><span class="poc-square" aria-hidden="true"></span>Projects</p>
  <h2 id="selected-projects-heading" class="projects-title">Selected Projects</h2>
  <p class="projects-hint">${projectsList.length} case studies · use the arrows, tabs or swipe to browse</p>
  <div class="proj-carousel" id="proj-carousel" role="region" aria-roledescription="carousel" aria-label="Selected Projects">
   <div class="proj-tabs">${projectsList.map((p, i) => `<button type="button" class="proj-tab${i === 0 ? ' is-active' : ''}" data-proj-dot="${i}" aria-label="Show project ${i + 1}: ${p.short}"${i === 0 ? ' aria-current="true"' : ''}><small>${String(i + 1).padStart(2, '0')}</small>${p.short}</button>`).join('')}</div>
   <button type="button" class="proj-hit proj-hit-prev" tabindex="-1" aria-hidden="true"></button>
   <button type="button" class="proj-hit proj-hit-next" tabindex="-1" aria-hidden="true"></button>
   <div class="proj-viewport" id="proj-viewport"><div class="proj-track" id="proj-track">${projectsList.map(projectSlide).join('')}</div></div>
   <button type="button" class="proj-side proj-side-prev" id="proj-prev" aria-label="Previous project"><span aria-hidden="true">←</span><em aria-hidden="true">Prev</em></button>
   <button type="button" class="proj-side proj-side-next" id="proj-next" aria-label="Next project"><span aria-hidden="true">→</span><em aria-hidden="true">Next</em></button>
   <div class="proj-controls">
    <span class="proj-count" aria-live="polite"><strong>01</strong> / ${String(projectsList.length).padStart(2, '0')}</span>
    <button type="button" class="proj-pause" id="proj-pause" aria-pressed="false">Pause</button>
   </div>
  </div>
 </div>
</section>`;
function initProjectsCarousel() {
 const root = document.getElementById('proj-carousel');
 if (!root || root.dataset.ready) return;
 root.dataset.ready = '1';
 const viewport = document.getElementById('proj-viewport');
 root.querySelectorAll('[data-h]').forEach(e => { e.style.setProperty('--h', e.dataset.h + '%'); e.style.setProperty('--i', e.dataset.i); });
 root.querySelectorAll('[data-c]').forEach(e => e.style.setProperty('--c', e.dataset.c));
 root.querySelectorAll('[data-wd]').forEach(e => { e.style.animationDelay = e.dataset.wd + 's'; });
 const track = document.getElementById('proj-track');
 const slides = [...track.querySelectorAll('.proj-slide')];
 const tabs = [...root.querySelectorAll('.proj-tab')];
 const count = root.querySelector('.proj-count strong');
 const pauseBtn = document.getElementById('proj-pause');
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const ADVANCE_MS = 16000, REPLAY_MS = 12000;
 const lastD = slides.map(() => 0);
 let index = 0, timer = null, replay = null, userPaused = reduce, hovering = false, focused = false, visible = false;
 const demoOf = (i) => slides[i].querySelector('.proj-demo');
 const crmTabs = [...root.querySelectorAll('.pd-tab')];
 const setView = (n) => crmTabs.forEach((t, i) => {
  const on = i === n;
  t.classList.toggle('is-on', on);
  t.setAttribute('aria-selected', on ? 'true' : 'false');
  t.tabIndex = on ? 0 : -1;
  document.getElementById('crm-view-' + i).hidden = !on;
 });
 const stopDemos = () => slides.forEach((s, i) => demoOf(i).classList.remove('is-playing'));
 const playDemo = () => {
  stopDemos();
  clearInterval(replay);
  if (reduce || !visible) return;
  const d = demoOf(index);
  void d.offsetWidth;
  d.classList.add('is-playing');
  replay = setInterval(() => { d.classList.remove('is-playing'); void d.offsetWidth; d.classList.add('is-playing'); }, REPLAY_MS);
 };
 const DROP = 40, FOOT = 110;
 const fitHeight = () => { viewport.style.height = (slides[index].offsetHeight + DROP + FOOT) + 'px'; };
 const go = (next) => {
  index = (next + slides.length) % slides.length;
  const n = slides.length;
  slides.forEach((s, i) => {
   let d = (((i - index) % n) + n) % n;
   if (d > n / 2) d -= n;
   if (Math.abs(d) === n / 2) d = lastD[i] < 0 ? -d : d;
   lastD[i] = d;
   const back = Math.abs(d) > 1;
   s.style.setProperty('--d', String(back ? Math.sign(d) : d));
   s.style.setProperty('--ad', back ? '1' : String(Math.abs(d)));
   s.classList.toggle('is-active', i === index);
   s.classList.toggle('is-back', back);
   s.classList.toggle('is-right', d > 0);
   s.classList.toggle('is-left', d < 0);
   s.inert = i !== index;
  });
  tabs.forEach((t, i) => { t.classList.toggle('is-active', i === index); if (i === index) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
  count.textContent = String(index + 1).padStart(2, '0');
  setView(0);
  fitHeight();
  playDemo();
 };
 const sync = () => {
  clearInterval(timer);
  if (!userPaused && !hovering && !focused && visible) timer = setInterval(() => go(index + 1), ADVANCE_MS);
 };
 document.getElementById('proj-prev').addEventListener('click', () => { go(index - 1); sync(); });
 document.getElementById('proj-next').addEventListener('click', () => { go(index + 1); sync(); });
 tabs.forEach((t, i) => t.addEventListener('click', () => { go(i); sync(); }));
 pauseBtn.addEventListener('click', () => {
  userPaused = !userPaused;
  pauseBtn.textContent = userPaused ? 'Play' : 'Pause';
  pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
  sync();
 });
 crmTabs.forEach((t, i) => {
  t.addEventListener('click', () => { setView(i); if (i === 0) playDemo(); });
  t.addEventListener('keydown', (e) => {
   if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
   e.stopPropagation();
   e.preventDefault();
   const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + crmTabs.length) % crmTabs.length;
   setView(n);
   crmTabs[n].focus();
   if (n === 0) playDemo();
  });
 });
 root.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { go(index + 1); sync(); }
  if (e.key === 'ArrowLeft') { go(index - 1); sync(); }
 });
 // Swipe left or right to change project. On touch the track follows the finger, then settles on the next or previous project.
 let startX = null, startY = null, dragging = false, swiped = false;
 const stageScale = () => {
  if (document.body.classList.contains('is-home-fluid')) return 1;
  return (root.getBoundingClientRect().width / 1920) || 1;
 };
 const releaseDrag = () => {
  dragging = false;
  track.classList.remove('is-dragging');
  track.style.removeProperty('--drag');
 };
 root.addEventListener('pointerdown', (e) => {
  if (e.button > 0) return;
  startX = e.clientX; startY = e.clientY; dragging = false;
 });
 root.addEventListener('pointermove', (e) => {
  if (startX === null || e.pointerType !== 'touch') return;
  const dx = e.clientX - startX, dy = e.clientY - startY;
  if (!dragging) {
   if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) { startX = null; return; }
   if (Math.abs(dx) < 10) return;
   dragging = true;
   track.classList.add('is-dragging');
   try { root.setPointerCapture(e.pointerId); } catch {}
  }
  track.style.setProperty('--drag', (dx / stageScale()).toFixed(1) + 'px');
 });
 const endSwipe = (e, cancelled) => {
  if (startX === null) return;
  const dx = e.clientX - startX;
  const wasDragging = dragging;
  startX = null;
  releaseDrag();
  if (cancelled || !wasDragging && Math.abs(dx) < 60) return;
  if (Math.abs(dx) > 60) {
   swiped = true;
   setTimeout(() => { swiped = false; }, 350);
   go(index + (dx < 0 ? 1 : -1));
   sync();
  }
 };
 root.addEventListener('pointerup', (e) => endSwipe(e, false));
 root.addEventListener('pointercancel', (e) => endSwipe(e, true));
 // A swipe that starts and ends on an arrow zone must not also count as a tap on that zone.
 root.addEventListener('click', (e) => { if (swiped) { swiped = false; e.preventDefault(); e.stopPropagation(); } }, true);
 root.querySelector('.proj-hit-prev').addEventListener('click', () => { go(index - 1); sync(); });
 root.querySelector('.proj-hit-next').addEventListener('click', () => { go(index + 1); sync(); });
 if (!reduce) {
  root.addEventListener('pointermove', (e) => {
   if (e.pointerType === 'touch') return;
   const r = root.getBoundingClientRect();
   const x = (e.clientX - r.left) / r.width - 0.5;
   const y = (e.clientY - r.top) / r.height - 0.5;
   track.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg');
   track.style.setProperty('--rx', (-y * 2.5).toFixed(2) + 'deg');
  });
  root.addEventListener('pointerleave', () => { track.style.setProperty('--ry', '0deg'); track.style.setProperty('--rx', '0deg'); });
 }
 root.addEventListener('mouseenter', () => { hovering = true; sync(); });
 root.addEventListener('mouseleave', () => { hovering = false; sync(); });
 root.addEventListener('focusin', () => { focused = true; sync(); });
 root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) { focused = false; sync(); } });
 if ('IntersectionObserver' in window) {
  new IntersectionObserver((entries) => {
   const now = entries.some(en => en.isIntersecting);
   if (now === visible) return;
   visible = now;
   playDemo();
   sync();
  }, { threshold: 0.35 }).observe(viewport);
 } else {
  visible = true;
 }
 window.addEventListener('load', fitHeight);
 go(0);
 sync();
}
const pigeon = () => `<div class="pigeon"><svg class="pigeon-svg" viewBox="0 0 120 64" aria-hidden="true" focusable="false"><g class="pg-wing pg-wing-far"><path d="M52 30C46 13 54 -1 76 1C72 11 72 21 72 31Z"/></g><path class="pg-tail" d="M34 31L8 27L6 37L35 38Z"/><path class="pg-body" d="M30 33C38 25 58 24 74 26C82 27 87 30 87 33C87 40 74 44 58 44C44 44 34 40 30 33Z"/><circle class="pg-body" cx="89" cy="29" r="7"/><path class="pg-beak" d="M95 27.5L103 30L95 32Z"/><g class="pg-wing pg-wing-near"><path d="M48 30C41 11 50 -3 77 0C73 11 73 22 73 31Z"/></g></svg></div>`;
const flock = (cls, n) => `<div class="flock ${cls}">${Array.from({ length: n }, pigeon).join('')}</div>`;

/* Scene effects: rain (01), pigeons (02), chimney smoke (03) */
/* Chimney pot tops in photo pixels (1280x720), left terrace then right. */
const CHIMNEYS = [[91,170],[247,232],[317,307],[361,277],[447,311],[510,342],[1013,272],[1046,224],[1105,168]].map(([x, y]) => [x / 1280, y / 720]);
function initSceneEffects() {
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const scenes = [...document.querySelectorAll('.services-scene, .poc-scene-right, .poc-scene-split')];
 if (!scenes.length || scenes[0].dataset.fx) return;
 scenes.forEach(s => { s.dataset.fx = '1'; s.classList.add('fx-scene'); });
 if (reduce) return;
 // 02: the agent figures are cut out of the photo. Once they come into view they
 // wipe in from the top down; scrolling back up past them wipes them out again.
 const figScene = document.querySelector('.poc-scene-right');
 const figs = figScene && figScene.querySelector('.poc-figures');
 if (figs) {
  let queued = false, shown = false;
  const HIDDEN = '56%', SHOWN = '94%';
  figs.style.setProperty('--edge', HIDDEN);
  const wipe = () => {
   queued = false;
   const r = figScene.getBoundingClientRect();
   const vh = window.innerHeight || 800;
   const figTop = r.top + r.height * 0.575;
   if (!shown && figTop < vh * 0.82) { shown = true; figs.style.setProperty('--edge', SHOWN); }
   else if (shown && figTop > vh * 0.98) { shown = false; figs.style.setProperty('--edge', HIDDEN); }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(wipe); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  wipe();
 }

 // Pause every effect while its scene is off screen.
 const io = new IntersectionObserver(entries => entries.forEach(e => {
  e.target.classList.toggle('fx-on', e.isIntersecting);
  e.target.dispatchEvent(new CustomEvent('fx-visibility', { detail: e.isIntersecting }));
 }), { threshold: 0.05 });
 scenes.forEach(s => io.observe(s));

 // 01: rain, drawn on a canvas in front of the whole scene.
 const rainScene = document.querySelector('.services-scene');
 const canvas = rainScene && rainScene.querySelector('.rain-canvas');
 if (canvas) {
  const ctx = canvas.getContext('2d');
  let W = 1920, H = 1071, raf = 0, last = 0, on = false;
  const far = [], near = [];
  const rand = (a, b) => a + Math.random() * (b - a);
  const seed = (d, layer) => {
   d.x = rand(-200, W + 200); d.y = rand(-H, H);
   d.v = layer ? rand(1450, 1900) : rand(850, 1150);
   d.l = layer ? rand(30, 52) : rand(12, 24);
  };
  const fill = (list, n, layer) => {
   while (list.length < n) { const d = {}; seed(d, layer); list.push(d); }
   list.length = n;
  };
  const LEAN = 0.2;
  const resize = () => {
   W = rainScene.offsetWidth || 1920; H = rainScene.offsetHeight || 1071;
   const wrap = document.querySelector('.home-stage-wrap');
   const stageScale = wrap ? wrap.clientWidth / 1920 : 1;
   const k = Math.max(0.6, Math.min(2, (window.devicePixelRatio || 1) * stageScale));
   canvas.width = Math.round(W * k); canvas.height = Math.round(H * k);
   ctx.setTransform(k, 0, 0, k, 0, 0);
   fill(far, Math.round(W * H / 6500), 0);
   fill(near, Math.round(W * H / 30000), 1);
  };
  const draw = (list, style, width) => {
   ctx.strokeStyle = style; ctx.lineWidth = width; ctx.beginPath();
   for (const d of list) { ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + d.l * LEAN, d.y + d.l); }
   ctx.stroke();
  };
  const step = (t) => {
   raf = on ? requestAnimationFrame(step) : 0;
   const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
   ctx.clearRect(0, 0, W, H);
   for (const list of [far, near]) for (const d of list) {
    d.y += d.v * dt; d.x += d.v * LEAN * dt;
    if (d.y - d.l > H) { d.y = -d.l - rand(0, 80); d.x = rand(-200, W + 200); }
   }
   draw(far, 'rgba(190,210,245,.2)', 1);
   draw(near, 'rgba(215,228,255,.36)', 1.6);
  };
  rainScene.addEventListener('fx-visibility', e => {
   on = e.detail;
   if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(step); }
  });
  resize();
  new ResizeObserver(resize).observe(rainScene);
  window.addEventListener('resize', resize);
 }

 // 03: smoke from the chimneys, placed using the photo's own geometry.
 const smokeLayer = document.querySelector('.smoke-layer');
 const smokePhoto = document.querySelector('.poc-scene-photo-west');
 if (smokeLayer && smokePhoto) {
  const emitters = CHIMNEYS.map(() => {
   const e = document.createElement('span');
   e.className = 'smoke';
   for (let i = 0; i < 10; i++) {
    const p = document.createElement('i');
    p.style.animationDelay = (-i * 0.66).toFixed(2) + 's';
    e.appendChild(p);
   }
   smokeLayer.appendChild(e);
   return e;
  });
  const place = () => {
   const bg = smokePhoto.parentElement;
   const bw = smokePhoto.offsetWidth, bh = smokePhoto.offsetHeight;
   const offX = bg.offsetLeft, offY = bg.offsetTop;
   const iw = smokePhoto.naturalWidth || 1280, ih = smokePhoto.naturalHeight || 720;
   const s = Math.max(bw / iw, bh / ih), dw = iw * s, dh = ih * s;
   const [px, py] = getComputedStyle(smokePhoto).objectPosition.split(' ').map(v => parseFloat(v) / 100);
   CHIMNEYS.forEach(([nx, ny], i) => {
    const x = (bw - dw) * px + nx * dw, y = (bh - dh) * py + ny * dh;
    const sx = offX + x, sy = offY + y;
    const e = emitters[i];
    e.style.setProperty('left', sx.toFixed(1) + 'px');
    e.style.setProperty('top', sy.toFixed(1) + 'px');
    e.style.setProperty('--k', (s / 1.9).toFixed(2));
    e.hidden = x < 20 || x > bw - 20;
   });
  };
  if (!smokePhoto.complete) smokePhoto.addEventListener('load', place, { once: true });
  place();
  new ResizeObserver(place).observe(smokePhoto);
 }
}

const illustrativeList = [
 {title: 'AI Receptionist for a Property Maintenance Company', text: 'A voice agent answers calls, gathers details about repair requests, books appointments and sends the team a concise summary. Staff can focus on the work that needs their attention while customer enquiries are captured even when the team is busy.'},
 {title: 'AI Agent for Online Customer Support', text: 'An AI agent answers common questions, gathers relevant details and checks order information through the retailer’s systems. When a case needs human attention, it passes the conversation to the right team member with a summary.'},
 {title: 'AI Agent for Preparing Sales Proposals', text: 'An AI agent asks prospective clients questions, organises their requirements and prepares a tailored proposal draft using the company’s services and pricing guidelines. A team member reviews the draft before it is sent.'},
 {title: 'AI Agent for Booking Property Viewings', text: 'An AI agent answers questions using property listing information, asks prospective tenants or buyers about their requirements and arranges viewings based on the agency’s availability. It records each enquiry in the CRM for follow-up.'},
 {title: 'From an Idea to an AI-Powered POC', wide: true, text: 'An entrepreneur has an idea for a tool that helps small service businesses manage customer enquiries. We build a proof of concept that uses AI to identify the requested service, capture key details and suggest the next step, giving the founder something concrete to demonstrate and test before investing in full product development.'}
];
const illustrativeSection = `<section class="ill-scene" id="illustrative-projects" data-stage="illustrative-projects" aria-labelledby="illustrative-projects-heading">
 <div class="ill-bg" aria-hidden="true"><img class="ill-photo" src="/assets/illustrative-projects-london-night.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async"></div>
 <div class="ill-shade" aria-hidden="true"></div>
 <div class="ill-inner">
  <p class="poc-kicker"><span class="poc-square" aria-hidden="true"></span>Illustrative concepts</p>
  <h2 id="illustrative-projects-heading" class="ill-title">Illustrative AI Projects</h2>
  <p class="ill-lead">The examples below show the kinds of solutions we can build.</p>
  <div class="ill-grid">${illustrativeList.map(p => `<article class="ill-card${p.wide ? ' ill-card-wide' : ''}"><span class="ill-tag">Illustrative concept</span><h3>${p.title}</h3><p>${p.text}</p></article>`).join('')}</div>
  <div class="ill-cta"><button type="button" data-open-modal="true" class="btn-primary landing-primary ill-cta-btn">Book your free consultation<span class="landing-arrow-wrap"><svg class="arrow-glide" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button></div>
 </div>
</section>`;
function home() {
 const services = [
  ['AI agents for customer service and sales', 'handle enquiries, collect information, answer common questions and pass complex requests to your team.', 'Customer service', 'sales'],
  ['Voice AI agents', 'answer calls, book appointments and record clear summaries.', 'Voice', 'voice'],
  ['WhatsApp and website chatbots', 'respond to customers and connect conversations with your business systems.', 'Chat', 'chat'],
  ['AI assistants for your team', 'find information across company documents and internal knowledge.', 'Internal knowledge', 'team'],
  ['Document processing with AI', 'extract and organise information from forms, invoices, orders and other documents.', 'Documents', 'docs'],
  ['Social media systems and bots', 'automate selected tasks across social platforms.', 'Social', 'social'],
  ['AI integration and training', 'identify useful applications and help your team put them to work.', 'Training', 'train']
 ];
 return `<div class="home-stage-wrap"><div id="top" class="landing-shell" data-home-stage>
  <canvas id="automation-canvas" class="landing-canvas" aria-hidden="true"></canvas>
  <div class="landing-vignette" aria-hidden="true"></div>
  <div class="hero-emblem-art" aria-hidden="true"><div id="hero-emblem-host"></div></div>
  <main class="landing-main">
   <div class="landing-grid" aria-hidden="true"><div></div><div></div><div></div></div>
   <div class="landing-wrap">
    <div class="landing-copy">
     <div class="reveal delay-1 landing-kicker-wrap">
      <span class="landing-kicker-square" aria-hidden="true"></span>
      <span class="landing-kicker">London-based AI &amp; Automation Studio</span>
     </div>
     <h1 class="reveal delay-2 hero-question">Still have a large team?</h1>
     <p class="reveal delay-3 landing-answer"><span class="hero-answer-lead">Our AI could help you do more with fewer people.</span><span class="hero-answer-body">We build AI agents, automation systems and custom software that take repetitive work off your team’s hands and help your business run more efficiently.</span></p>
     <div class="reveal delay-4 landing-actions"><button type="button" data-open-modal="true" class="btn-primary landing-primary">Book your free consultation<span class="landing-arrow-wrap"><svg class="arrow-glide" width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button><button type="button" id="selected-projects-link" class="landing-secondary"><span>Explore selected projects</span><span>→</span></button></div>
     <div class="reveal delay-5 landing-meta">
      <span class="crosshair landing-meta-crosshair landing-meta-crosshair-left" aria-hidden="true"></span>
      <span class="crosshair landing-meta-crosshair landing-meta-crosshair-right" aria-hidden="true"></span>
      <div class="landing-meta-row"><span class="landing-meta-label">Location:</span><span class="landing-meta-value">London &amp; Online</span></div>
      <div class="landing-meta-divider" aria-hidden="true"></div>
      <div class="landing-meta-row"><span class="landing-meta-label">First Consultation:</span><span class="landing-meta-value">Free</span></div>
      <div class="landing-meta-divider" aria-hidden="true"></div>
      <div class="landing-meta-row"><span class="landing-meta-label">Expertise:</span><span class="landing-meta-value">AI Agents, Automation &amp; Software</span></div>
      <div class="landing-meta-divider" aria-hidden="true"></div>
      <button type="button" id="scroll-explore-btn" class="landing-scroll-btn"><span>Scroll to explore</span><span class="landing-scroll-icon"><svg class="scroll-cue-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M8 3.5V12.5M8 12.5L4.5 9M8 12.5L11.5 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>
     </div>
    </div>
   </div>
  </main>
  <section class="services-scene" id="practical-ai" data-stage="practical-ai">
   <div class="services-scene-bg" aria-hidden="true">
    <img class="services-scene-photo" src="/assets/services-westminster-calm.jpg" alt="" width="1024" height="576" decoding="async">
   </div>
   <div class="services-scene-shade" aria-hidden="true"></div>
   <canvas class="rain-canvas" aria-hidden="true"></canvas>
   <div class="services-scene-inner">
    <p class="services-scene-stamp">London · 2026</p>
    <div class="services-intro">
     <p class="services-kicker">Services</p>
     <h2>Practical AI for real business needs</h2>
     <p>We design AI solutions around your business, your customers and the way your team works.</p>
    </div>
    <div class="services-notes">
     ${services.map(([title, text, label, kind]) => serviceNote(title, text, label, kind)).join('')}
    </div>
    <div class="services-cta">
     <p>Not sure where AI could help?</p>
     <a class="services-cta-link" href="/book">Arrange your free consultation</a>
    </div>
   </div>
  </section>
  <div class="poc-scene poc-scene-right">
   <div class="poc-scene-bg" aria-hidden="true"><img class="poc-scene-photo" src="/assets/poc-city-empty.jpg" alt="" width="2560" height="1440" decoding="async"><img class="poc-scene-photo poc-figures" src="/assets/poc-agents-alpha.png" alt="" width="2560" height="1440" decoding="async"><div class="birds">${flock('fl1', 7)}${flock('fl2', 5)}${flock('fl3', 3)}</div></div>
   <div class="poc-scene-shade" aria-hidden="true"></div>
   <section class="poc-section" id="build-poc" data-stage="build-poc">
    <div class="poc-inner">
     <div class="poc-head">
      <p class="poc-kicker"><span class="poc-square" aria-hidden="true"></span>BUILD A PROOF OF CONCEPT (POC)</p>
      <h2 class="poc-title">Proof Of Concept</h2>
      <p class="poc-lead">Have an idea? Let’s build a POC to show that it can work. Turn your idea into something people can see, try and evaluate before committing to full-scale development.</p>
     </div>
     <div class="poc-body">
      <ul class="poc-list">
       <li><span><strong>Interactive prototypes:</strong> show how a product could look and feel.</span></li>
       <li><span><strong>MVP development:</strong> build an initial version to test with users or present to investors.</span></li>
       <li><span><strong>Product development:</strong> take a validated concept through design, development and launch.</span></li>
      </ul>
      <p class="poc-close">From the first conversation to a working prototype, we help you work out what to build next.</p>
      <div class="poc-cta-row">
       <a class="poc-cta" href="/book">Discuss your idea in a free consultation <span aria-hidden="true">→</span></a>
      </div>
     </div>
    </div>
   </section>
  </div>
  <div class="poc-scene poc-scene-split">
   <div class="poc-scene-bg" aria-hidden="true"><img class="poc-scene-photo poc-scene-photo-west" src="/assets/custom-residential-chimneys-agents.jpg" alt="" width="1024" height="576" decoding="async"></div>
   <div class="poc-scene-shade" aria-hidden="true"></div>
   <div class="smoke-layer" aria-hidden="true"></div>
   <section class="poc-section" id="custom-systems" data-stage="custom-systems">
    <div class="poc-inner">
     <div class="poc-head">
      <p class="poc-kicker"><span class="poc-square" aria-hidden="true"></span>Custom Systems</p>
      <h2 class="poc-title poc-title-two">Custom systems,<br>apps and automation</h2>
      <p class="poc-lead">We build technology around your business processes and connect the tools your team already uses.</p>
     </div>
     <div class="poc-body">
      <ul class="poc-list">
       <li><span>Custom CRMs and business management systems</span></li>
       <li><span>Web and mobile applications</span></li>
       <li><span>Business process automation</span></li>
       <li><span>Integrations between existing platforms</span></li>
       <li><span>E-commerce and dropshipping automation</span></li>
       <li><span>Dashboards, reports and data connections</span></li>
       <li><span>Ongoing support, maintenance and system improvements</span></li>
      </ul>
     </div>
    </div>
   </section>
  </div>
 ${selectedProjectsSection}
 ${illustrativeSection}
 </div></div>`;
}
function about() {return `${topHero('ABOUT US','Creating technology for <span>smart business growth</span>','')}<section class="section container"><div class="section-heading"><p class="eyebrow blue">OUR STORY</p><h2>Making AI and automation accessible.</h2></div><div class="story"><p>Solved by Automation was established with a simple vision: to make artificial intelligence and automation accessible to small and established businesses.</p><p>With an academic background in artificial intelligence and a practical interest in emerging technologies, our founder believes that businesses should benefit from technological innovation without unnecessary complexity or expense.</p></div><div class="three-cards">${[['layers','Our approach','AI-assisted development and modern automation to create practical, tailored solutions.'],['code','Specialist support','Where projects require additional expertise, we bring in independent software professionals.'],['shield','Our philosophy','Transparent, simple and responsible innovation, keeping you in control at all times.']].map(([ic,title,text])=>`<article class="info-card">${icon(ic)}<h3>${title}</h3><p>${text}</p></article>`).join('')}</div></section><section class="section soft" id="approach"><div class="container process-layout"><div><p class="eyebrow blue">HOW WE WORK</p><h2>A clear path from<br>conversation to solution.</h2><p>We begin by understanding your needs. You can come with a specific idea or a process you would like to improve.</p></div><ol class="process-list"><li><span>Free initial consultation</span><p>Thirty minutes on the phone, with no obligation. We listen to the work you already do.</p></li><li><span>Optional assessment</span><p>We review your processes remotely or onsite and recommend where automation could help.</p></li><li><span>Proposal and development</span><p>Agree the scope and quotation, then build and test the solution together.</p></li><li><span>Implementation and support</span><p>Introduce the solution, provide guidance and discuss any ongoing support you need.</p></li></ol></div></section>${cta}`;}
const choice = ([id,ic,name,desc]) => `<label class="service-choice"><input type="checkbox" name="services" value="${id}"><span class="choice-check">${icon('check')}</span>${icon(ic)}<strong>${name}</strong><span>${desc}</span></label>`;
function choices() {return `<fieldset id="services"><legend>What are you interested in?</legend><p class="field-help">Choose any that apply.</p>${serviceGroups.map(([title,items])=>`<fieldset class="choice-group"><legend>${title}</legend><div class="service-grid choice-grid">${items.map(choice).join('')}</div></fieldset>`).join('')}<div class="service-grid choice-grid">${choice(shaped)}${choice(services.at(-1))}</div></fieldset>`;}
function servicesPage() {const card = ([id,ic,name,desc]) => `<li id="${id}">${icon(ic)}<h3>${name}</h3><p>${desc}</p><a class="text-link" href="/book">Book a call</a></li>`;return `${topHero('SERVICES','The work we can take on.','Each one is a tool for a job your team already does.', `<div class="button-row"><a class="button" href="/book">Book a Consultation</a></div>`)}<section class="section container service-why"><h2>Why AI solutions matter for businesses</h2><p>AI has the potential to transform how your business works, but many organisations struggle to identify where it can deliver the greatest value.</p><p>Our approach helps bridge the gap between AI ambition and practical implementation, enabling businesses to adopt AI with confidence and achieve measurable outcomes.</p><p>Backed by expert knowledge, clear governance and a focus on real-world business outcomes, we help organisations introduce AI in a way that feels natural for their teams, delivers lasting value and supports long-term growth.</p></section><section class="section container service-catalogue">${serviceGroups.map(([title,items])=>`<section class="service-block"><h2>${title}</h2><ul class="service-list">${items.map(card).join('')}</ul></section>`).join('')}<section class="service-block"><ul class="service-list service-list-single">${card(shaped)}</ul></section></section>${cta}`;}
function details() {return `<div class="form-grid"><label>Full name <span class="required">*</span><input name="name" autocomplete="name" required maxlength="120"></label><label>Business name <span class="required">*</span><input name="business" autocomplete="organization" required maxlength="160"></label><label class="full">Email address <span class="required">*</span><input type="email" name="email" autocomplete="email" required maxlength="254"></label></div><fieldset class="phone-options"><legend>May we contact you by telephone about this enquiry?</legend><label class="radio"><input type="radio" name="phonePermission" value="false" checked> I prefer email</label><label class="radio"><input type="radio" name="phonePermission" value="true"> Yes, you may telephone me</label><label id="phone-field" hidden>Telephone number<input type="tel" name="phone" autocomplete="tel" maxlength="40"></label></fieldset><label class="honeypot" aria-hidden="true">Leave empty<input name="website" tabindex="-1" autocomplete="off"></label>`;}
const caseChat = wa('18:02', `<p class="bubble out">Hi. Can I move Thursday? Something came up.</p><p class="bubble in">Hi Ryan, at the moment our next available slots are Thursday at 20:00 or Friday at 06:30. Would either of these work?</p><p class="bubble out">Friday 6:30 please.</p><p class="bubble in">Friday at 06:30 is yours, Ryan. Thanks.</p>`);
function caseStudy() {return `<section class="top-hero case-hero"><div class="hero-field" aria-hidden="true"></div><img class="top-hero-mark" src="/assets/mark.png?v=7" alt="" width="547" height="485"><div class="wide case-hero-inner"><img class="case-hero-face" src="/assets/luca.jpg?v=2" width="132" height="132" alt=""><div><p class="eyebrow">CASE STUDY</p><h1>Meet Luca - a busy personal trainer</h1></div></div></section><section class="section container"><div class="luca-story"><article class="luca-scene"><div class="luca-scene-text"><p class="eyebrow blue">WHATSAPP</p><h3>A client moves their session.</h3><ol class="luca-steps"><li>Ryan asks to move his Thursday session.</li><li>The assistant greets him by name and offers the next two free slots.</li><li>Ryan picks Friday at 06:30 and it is booked.</li></ol><p>Luca stays with his clients while the chat takes care of it.</p></div><div class="luca-scene-phone case-chat" role="img" aria-label="Example WhatsApp conversation: Ryan asks to move Thursday, is offered Thursday at 20:00 or Friday at 06:30, picks Friday at 06:30, and it is confirmed.">${caseChat}</div></article></div></section>${cta}`;}
function contact() {return `${topHero('LET’S TALK','How can we help <span>your business?</span>','')}<section class="container form-section"><form id="enquiry-form" class="form-panel"><div class="form-grid needs-fields"><label>What type of business do you run?<input name="businessType" placeholder="e.g. solicitor, accountant, retailer" maxlength="160"></label><label>What would you like to improve? <span class="required">*</span><textarea name="improvements" placeholder="Tell us about your daily challenges…" required maxlength="3000" rows="4"></textarea></label></div><div class="contact-paths"><div class="consult-card">${icon('phone')}<h2>Ask for a call.</h2><p>Free phone call<br><strong>30 minutes · No obligation</strong></p><button type="button" class="button" id="continue-booking">Choose a time</button></div><div class="email-form"><p class="eyebrow blue">PREFER EMAIL?</p><h2>Send us your enquiry.</h2>${details()}<p class="small-copy">${config.launch ? `Review your enquiry in your email app, then press Send. ` : ''}We’ll only use your details to respond to this enquiry. <a href="/privacy">Privacy information</a></p><button type="submit" class="button" id="send-enquiry">${config.launch?'Open enquiry in email app':config.preview?'Save a test enquiry':'Send enquiry'}</button><div class="form-message" role="status" aria-live="polite"></div></div></div></form></section>`;}
function consultFields() {return `<div class="form-grid"><label>Full name <span class="required">*</span><input name="name" autocomplete="name" required maxlength="120"></label><label>Business name <span class="required">*</span><input name="business" autocomplete="organization" required maxlength="160"></label><label>Email address <span class="required">*</span><input type="email" name="email" autocomplete="email" required maxlength="254"></label><label>Telephone <span class="required">*</span><input type="tel" name="phone" autocomplete="tel" required maxlength="40" placeholder="The number we should call"></label><label class="full">What would you like to talk about? <span class="required">*</span><textarea name="improvements" required maxlength="3000" rows="4" placeholder="The job that keeps coming back."></textarea></label></div><fieldset class="phone-options"><legend>If you already know how you’d like to go on</legend><label class="radio"><input type="radio" name="way" value="tool"> A tool built for the work</label><label class="radio"><input type="radio" name="way" value="visit"> A team in the office</label><label class="radio"><input type="radio" name="way" value="unsure" checked> Happy to decide on the call</label></fieldset><label class="honeypot" aria-hidden="true">Leave empty<input name="website" tabindex="-1" autocomplete="off"></label>`;}
function booking() {return `${topHero('BOOK A CONSULTATION','Thirty minutes <span>on the phone.</span>','Free, with no obligation. Pick a time, or ask for a call back.')}<section class="container booking-section"><div class="booking-layout"><div class="form-panel diary-panel"><div class="book-modes" role="group" aria-label="How should we arrange the call"><button type="button" class="book-mode" id="mode-slot" aria-pressed="true">${icon('calendar')}<span><strong>Pick a time</strong><small>30 minutes · UK time</small></span></button><button type="button" class="book-mode" id="mode-callback" aria-pressed="false">${icon('phone')}<span><strong>Ask for a call back</strong><small>Leave your number</small></span></button></div><div id="diary"></div><div class="hours-block" id="hours" hidden><h2 id="hours-label"></h2><div class="hour-list" id="hour-list"></div></div><div class="callback-note" id="callback-note" hidden><h2>We’ll call you back.</h2><p>${config.launch ? 'Leave your number, and the day and time you prefer. We will confirm the time when we reply.' : 'Leave your number, and the day and time you prefer. That hour comes off the diary.'}</p></div></div><div class="booking-main form-panel"><form id="consult-form"><h2 id="book-heading">Request this time</h2><p id="chosen-time">Choose a day, then a time.</p><div class="form-grid preference" id="callback-when" hidden><label>Preferred day <span class="required">*</span><select name="preferredDay"><option value="">Choose a day</option></select></label><label>Preferred time <span class="required">*</span><select name="preferredTime"><option value="">Choose a time</option><option>09:00</option><option>09:30</option><option>10:00</option><option>10:30</option><option>11:00</option><option>11:30</option><option>12:00</option><option>12:30</option><option>13:00</option><option>13:30</option><option>14:00</option><option>14:30</option><option>15:00</option><option>15:30</option><option>16:00</option><option>16:30</option></select></label></div>${consultFields()}<p id="booking-context" class="small-copy"></p><p class="small-copy">${config.launch ? `This opens your email app, addressed to ${esc(config.contactEmail)}. No time is booked until we reply.` : 'This preview saves your request on this Mac and holds that hour on the diary. No email is sent.'} <a href="/privacy">Privacy information</a></p><button type="submit" class="button" disabled>Request this time</button><div class="form-message" role="status" aria-live="polite"></div></form></div></div></section>`;}
function legal(type) {
 const email='<a href="mailto:hello@beyond-automation.co.uk">hello@beyond-automation.co.uk</a>';
 const content={
 privacy: ['Privacy information', `<h2>About this notice</h2><p>Solved by Automation is a service being developed by BeyondReel.ai. BeyondReel.ai is responsible for the enquiry information described here. This notice covers the current website and email enquiry flow. Contact ${email} about your information. We use your information to respond to requests and arrange trial consultations. Our lawful basis is our legitimate interest in handling enquiries and testing the service you have asked to try; where you request steps towards a paid agreement, we process the necessary information for those pre-contractual steps.</p><h2>Information you choose to share</h2><p>The forms ask for your name, business, email address, enquiry and, when you request a call, your telephone number and preferred time. Please do not include client records, health information, passwords or payment details.</p><h2>How enquiries work</h2><p>On the public site, submitting a form prepares a message in your email application. You must press Send there. The form does not save your enquiry to a shared website database or automatically send an email. We use the information you send to respond and arrange the conversation you requested. We do not automatically subscribe enquiries to marketing.</p><h2>Who handles the information</h2><p>Domain email is forwarded through Names.co.uk to our Google Gmail inbox. Your own email provider also handles the message. The website is hosted on GitHub Pages; hosting providers may process connection information for delivery and security. Email and hosting providers have their own processing and backup arrangements. We do not promise that deleting an email removes all provider backups.</p><h2>Browser storage</h2><p>If you continue from the questionnaire to booking, your selected services and enquiry description are temporarily stored in this browser tab. See our <a href="/cookies">cookie and storage information</a>. Closing the tab normally ends that session; browser restore features may retain it.</p><h2>How long we keep information</h2><p>We delete unsuccessful enquiries and trial booking records 90 days after the last contact. If an enquiry becomes a paid project, we will explain the retention arrangements for that project separately. A specific legal obligation or dispute may require particular records to be retained longer. Provider backups may follow different deletion schedules.</p><h2>Your choices and requests</h2><p>You can contact ${email} to ask about access, correction or deletion of information you have sent, or raise a concern. Other rights, including restriction, objection and portability, depend on the circumstances. You can also <a href="https://ico.org.uk/make-a-complaint/">raise a concern with the UK Information Commissioner’s Office</a>.</p><h2>Before connected bookings</h2><p>This notice will be updated with the chosen booking provider and any relevant international transfer arrangements before a shared booking service is enabled.</p>`],
 terms: ['Terms &amp; conditions', `<h2>Using this development website</h2><p>Solved by Automation is a service being developed by BeyondReel.ai. We are preparing and testing these services. These terms describe use of this website and requests for an introductory conversation. They are not a contract for a paid development project.</p><h2>Consultations and trial requests</h2><p>The introductory phone conversation is free and planned for 30 minutes. The current diary lets you request a preferred time by email. Displayed times are UK time (Europe/London). Choosing a time does not reserve it, check a shared calendar or guarantee availability. We will agree the time with you by reply.</p><h2>Changing or cancelling a request</h2><p>Email ${email}, preferably by replying to the arrangement email. Include your name and the requested date and time. Automatic reminders, cancellation links and rescheduling are not connected yet.</p><h2>Examples and planned services</h2><p>Illustrated conversations, example quotations and service scenarios show proposed uses. Unless explicitly identified as a completed project, they are not verified client results or promises of performance. Products under development may change after testing.</p><h2>Paid work</h2><p>This website takes no payments. Before any paid work begins, the supplier identity, scope, price, taxes, delivery arrangements, ownership, support and cancellation terms must be agreed separately in writing. An enquiry does not commit you to purchasing work.</p><h2>Responsible use</h2><p>Please provide information you are entitled to share and do not misuse the forms, impersonate others or attempt to disrupt the website. External services have their own terms. Nothing on this page limits rights or responsibilities that cannot lawfully be excluded.</p><h2>Questions or concerns</h2><p>Contact ${email} about this website, a consultation request or these terms.</p>`],
 cookies: ['Cookies &amp; browser storage', `<h2>What the website uses</h2><p>The website code does not add advertising trackers or analytics cookies. Its questionnaire uses session storage to carry your selected services, business type and enquiry description to the booking page when you choose to continue.</p><h2>Clear your saved questionnaire</h2><p>You can remove these saved answers now. This does not delete emails you have already sent or information held by your email provider.</p><button class="button" id="clear-questionnaire" type="button">Clear saved questionnaire</button><p id="storage-status" role="status"></p><h2>Hosting and external services</h2><p>The hosting platform may use storage or connection information needed to deliver and secure the site. Opening your email application takes you to a separate service. No calendar widget is currently embedded. We will review storage and consent requirements before adding booking, analytics or other embedded services.</p><p>For information about enquiries, read our <a href="/privacy">privacy information</a>. Questions: ${email}.</p>`]
 };
 const [title,body]=content[type];
 return `${hero('SOLVED BY AUTOMATION',title,'Website and consultation information')}<section class="section container prose"><p class="small-copy">Updated 25 November 2026</p>${body}<p><a class="button" href="/contact">Contact us</a></p></section>`;
}
function explainersPage() {
  return `<section class="top-hero case-hero explainer-hero">
  <div class="hero-field" aria-hidden="true"></div>
  <div class="hero-emblem-art" aria-hidden="true"><div id="hero-emblem-host"></div></div>
  <div class="wide case-hero-inner"><div>
    <p class="eyebrow">EXPLAINERS</p>
    <h1>Examples Of Products We Can Build For Your Business</h1>
  </div></div>
</section>
<section class="section container explainer-section" aria-label="Product example films">
  <div class="explainer-player" id="explainer-player">
    <ol class="explainer-list" id="explainer-list" aria-label="Explainer episodes"></ol>
    <div class="explainer-stage">
      <video id="explainer-video" controls playsinline preload="metadata" poster=""></video>
      <div class="explainer-now">
        <p class="explainer-day" id="explainer-day"></p>
        <h3 id="explainer-title"></h3>
        <p id="explainer-purpose"></p>
      </div>
    </div>
  </div>
  <p class="explainer-grow" id="explainer-count" role="status"></p>
</section>${cta}`;
}
async function mountExplainerPlayer() {
  const listEl = document.getElementById('explainer-list');
  const video = document.getElementById('explainer-video');
  if (!listEl || !video) return;
  let episodes = [];
  try {
    const data = await (await fetch('/assets/explainers/videos.json', { cache: 'no-store' })).json();
    if (Array.isArray(data)) episodes = data.slice().sort((a, b) => Number(a.number) - Number(b.number));
  } catch {
    listEl.innerHTML = '<li class="explainer-empty">Explainers are unavailable just now.</li>';
    return;
  }
  if (!episodes.length) {
    listEl.innerHTML = '<li class="explainer-empty">No explainers published yet.</li>';
    return;
  }
  const dayEl = document.getElementById('explainer-day');
  const titleEl = document.getElementById('explainer-title');
  const purposeEl = document.getElementById('explainer-purpose');
  const countEl = document.getElementById('explainer-count');
  if (countEl) countEl.textContent = `${episodes.length} example${episodes.length === 1 ? '' : 's'} so far. More are added as they are ready.`;

  const select = (index, { autoplay = false } = {}) => {
    const item = episodes[index];
    if (!item) return;
    const slug = String(item.slug || '');
    const src = `/assets/explainers/${slug}.mp4`;
    const poster = `/assets/explainers/${slug}.jpg`;
    listEl.querySelectorAll('[aria-current]').forEach((node) => node.removeAttribute('aria-current'));
    const active = listEl.querySelector(`[data-index="${index}"]`);
    if (active) active.setAttribute('aria-current', 'true');
    if (dayEl) dayEl.textContent = item.category || 'Product example';
    if (titleEl) titleEl.textContent = item.name || slug;
    if (purposeEl) purposeEl.textContent = item.purpose || item.hook || '';
    if (video.dataset.slug !== slug) {
      video.poster = poster;
      video.src = src;
      video.dataset.slug = slug;
      video.load();
    }
    if (autoplay) {
      const play = video.play();
      if (play && typeof play.catch === 'function') play.catch(() => {});
    }
  };

  listEl.innerHTML = episodes.map((item, index) => {
    return `<li><button type="button" class="explainer-item" data-index="${index}" data-slug="${esc(item.slug)}"><span class="explainer-num">${esc(item.category || 'Example')}</span><span class="explainer-item-copy"><strong>${esc(item.name)}</strong><small>${esc(item.hook || item.purpose || '')}</small></span></button></li>`;
  }).join('');

  listEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-index]');
    if (!btn) return;
    select(Number(btn.dataset.index), { autoplay: true });
  });
  video.addEventListener('ended', () => {
    const current = Number(listEl.querySelector('[aria-current]')?.dataset.index || 0);
    if (current < episodes.length - 1) select(current + 1, { autoplay: true });
  });
  select(0);
}
// Pages for one kind of business. Only describe what exists or what we can build; never invent results or customers.
const tradePage = ({eyebrow, title, intro, sections, faqs}) => `${topHero(eyebrow, title, intro, buttons)}<section class="section container prose">${sections.map(([heading, body]) => `<h2>${heading}</h2>${Array.isArray(body) ? `<ul>${body.map(line => `<li>${line}</li>`).join('')}</ul>` : `<p>${body}</p>`}`).join('')}<h2>Common questions</h2>${faqs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('')}</section>${cta}`;
const signShops = () => tradePage({
 eyebrow: 'FOR SIGN AND PRINT SHOPS',
 title: 'Quotes and invoices <span>for UK sign shops.</span>',
 intro: 'One simple tool that takes a job from quote to approval to invoice, without typing it all twice.',
 sections: [
  ['What it does', [
   'Write a quote with your own descriptions, quantities and prices.',
   'Send your customer a link, so they can approve the quote online.',
   'Follow each job through your shop, with private notes only your team can see.',
   'Turn the approved quote into an invoice, with VAT worked out line by line.',
   'See which invoices are due or late, with a reminder email ready for you to check and send.'
  ]],
  ['You stay in control', 'You set every price and press send on every email. Once an invoice is issued it can’t be changed by accident, and invoice numbers never repeat.'],
  ['Who it is for', 'Small sign makers, print shops and vehicle graphics businesses that write quotes in Word, Excel or WhatsApp, then type them out again as invoices.']
 ],
 faqs: [
  ['How much does it cost?', 'Tell us how your shop works and we’ll give you a clear price before you decide anything. The first call is free.'],
  ['Does it work if I’m not VAT-registered?', 'Yes. UK shops can choose “not VAT-registered” and invoices are set out without VAT.'],
  ['Can I see it before I decide?', 'Yes. On a free 30-minute call we can go through one of your own jobs, from quote to invoice.'],
  ['Can it be changed to suit my shop?', 'Yes. We build software, so we can adapt it to the way you already work.']
 ]
});
const salonBooking = () => tradePage({
 eyebrow: 'FOR SALONS, SPAS AND CLINICS',
 title: 'Booking automation <span>for London salons.</span>',
 intro: 'We build assistants that answer calls and WhatsApp messages and book appointments while your team is with clients.',
 sections: [
  ['What we can build for you', [
   'A voice assistant that answers calls and books or moves appointments.',
   'A WhatsApp assistant that offers your free times and confirms the booking.',
   'Reminders before each appointment, to help reduce no-shows.',
   'A connection to the booking system you already use, where it allows one.'
  ]],
  ['An example from our work', 'A Thai massage business in London with 10 treatment rooms had many customers who preferred to book by phone or WhatsApp. We built a voice bot and a WhatsApp chatbot that connect directly to its booking system. <a href="/#selected-projects">See our projects</a>.'],
  ['When something is unusual', 'If the assistant isn’t sure, it passes the conversation to a person in your team instead of guessing.']
 ],
 faqs: [
  ['How much does it cost?', 'It depends on your booking system and how many calls and messages you get. We give you a clear quote before any paid work starts. The first call is free.'],
  ['Do I have to change my booking system?', 'Usually not. We check first whether your current system can be connected.'],
  ['Can customers still speak to a person?', 'Yes. You decide when a call or message should go to your team.'],
  ['Do you visit in person?', 'Yes, we can meet in London or online.']
 ]
});
const pages = {'/':home,'/sign-shops':signShops,'/salon-booking':salonBooking,'/services':home,'/case-study':caseStudy,'/about':about,'/contact':contact,'/book':booking,'/explainers':explainersPage,'/privacy':()=>legal('privacy'),'/terms':()=>legal('terms'),'/cookies':()=>legal('cookies')};
const titles = {'/':'Practical AI for your business','/sign-shops':'Quote and invoice tool for UK sign shops','/salon-booking':'Booking automation for London salons','/case-study':'Case study','/about':'About us','/contact':'Contact us','/book':'Book a free consultation','/explainers':'Explainers','/privacy':'Privacy information','/terms':'Terms and conditions','/cookies':'Cookies and browser storage'};
document.title = `${titles[route] || 'Page not found'} | Solved by Automation`;
document.body.classList.toggle('is-home', route === '/');
document.body.classList.toggle('is-explainers', route === '/explainers');
$('#app').innerHTML = header + `<main id="main">${(pages[route] || (()=>hero('PAGE NOT FOUND','Let’s get you back on track.','', '<a class="button" href="/">Go home</a>')))()}</main>` + modalUi + footer;
$('#app').removeAttribute('data-static');
if (route === '/explainers') mountExplainerPlayer();
$('#clear-questionnaire')?.addEventListener('click',()=>{try{sessionStorage.removeItem('beyond-questionnaire');$('#storage-status').textContent='Your saved questionnaire has been cleared.';}catch{$('#storage-status').textContent='Please clear this site’s storage in your browser settings.'}});
drawHomeMark();
animatePath();
setupGuidedScroll();
setupHeroIn();
const HOME_STAGE_WIDTH = 1920;
const HOME_FLUID_MAX = 1099;
function homeNeedsFluid() {
 return window.matchMedia(`(max-width: ${HOME_FLUID_MAX}px)`).matches;
}
function fitHomeStage() {
 const stage = document.querySelector('[data-home-stage]');
 const wrap = stage?.parentElement;
 if (!stage || !wrap || !document.body.classList.contains('is-home')) return;
 if (!wrap.dataset.noScroll) {
  // The wrap clips the scaled stage; stop anything (nav links, focus, find in page) from scrolling inside it.
  wrap.dataset.noScroll = '1';
  wrap.addEventListener('scroll', () => { wrap.scrollTop = 0; wrap.scrollLeft = 0; });
 }
 const fluid = homeNeedsFluid();
 document.body.classList.toggle('is-home-fluid', fluid);
 if (fluid) {
  stage.style.transform = '';
  wrap.style.height = '';
 } else {
  const scale = wrap.clientWidth / HOME_STAGE_WIDTH;
  stage.style.transform = `scale(${scale})`;
  const rawH = Math.max(stage.scrollHeight, stage.offsetHeight, 1);
  wrap.style.height = `${Math.ceil(rawH * scale)}px`;
 }
 const photo = stage.querySelector('.services-scene-photo');
 if (photo && !photo.dataset.fitBound) {
  photo.dataset.fitBound = '1';
  if (!photo.complete) photo.addEventListener('load', fitHomeStage, { once: true });
 }
}
window.fitHomeStage = fitHomeStage;
setupSiteChrome();
initProjectsCarousel();
initSceneEffects();
fitHomeStage();
requestAnimationFrame(() => fitHomeStage());
window.addEventListener('resize', () => { fitHomeStage(); });

function setupGuidedScroll() {
 const stages = [...document.querySelectorAll('[data-stage]')];
 const moments = [...document.querySelectorAll('[data-moment]')];
 const rails = [...document.querySelectorAll('[data-rail]')];
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 if (reduce || !('IntersectionObserver' in window)) {
  moments.forEach(node => node.classList.add('is-in'));
  return;
 }
 const momentObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
   entry.target.classList.toggle('is-in', entry.isIntersecting || entry.intersectionRatio > 0.35);
   if (entry.isIntersecting) entry.target.classList.add('is-seen');
  }
 }, { threshold: [0.2, 0.45, 0.7], rootMargin: '-12% 0px -18% 0px' });
 moments.forEach(node => momentObserver.observe(node));
 const stageObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   const id = entry.target.getAttribute('data-stage') || entry.target.id;
   rails.forEach(rail => rail.classList.toggle('is-active', rail.getAttribute('data-rail') === id));
  }
 }, { threshold: 0.2, rootMargin: '-25% 0px -40% 0px' });
 stages.forEach(node => stageObserver.observe(node));
}
function setupHeroIn() {
 const nodes = [...document.querySelectorAll('[data-hero-in]')];
 if (!nodes.length) return;
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  nodes.forEach(node => node.classList.add('is-in'));
  return;
 }
 requestAnimationFrame(() => nodes.forEach((node, i) => {
  node.style.transitionDelay = `${180 + i * 140}ms`;
  node.classList.add('is-in');
 }));
}
function setupSiteChrome() {
 const emblemHost = document.getElementById('header-emblem-host');
 const canvas = document.getElementById('automation-canvas');
 const ctx = canvas ? canvas.getContext('2d') : null;
 // landing-fix.js also has a copy of this animation; this one drives the hero canvas, so the copy stays idle.
 window.__heroCanvasDriven = Boolean(ctx);
 const touchScreen = window.matchMedia('(pointer: coarse)').matches;
 let heroOnScreen = true;
 if (canvas && 'IntersectionObserver' in window) new IntersectionObserver(entries => { heroOnScreen = entries[0].isIntersecting; }).observe(canvas);

 function buildSkeletonGearPaths(cfg, cx, cy) {
  const { teeth, rRoot, rPitch, rOuter, rRimInner, rHubOuter, rHubInner, spokes, spokeHalfAngleDeg } = cfg;
  const step = (Math.PI * 2) / teeth;
  const pts = [];
  for (let i = 0; i < teeth; i++) {
   const base = i * step;
   const aRootL = base - step * 0.27;
   const aPitchL = base - step * 0.20;
   const aTipL = base - step * 0.125;
   const aTipR = base + step * 0.125;
   const aPitchR = base + step * 0.20;
   const aRootR = base + step * 0.27;
   pts.push([cx + Math.cos(aRootL) * rRoot, cy + Math.sin(aRootL) * rRoot]);
   pts.push([cx + Math.cos(aPitchL) * rPitch, cy + Math.sin(aPitchL) * rPitch]);
   pts.push([cx + Math.cos(aTipL) * rOuter, cy + Math.sin(aTipL) * rOuter]);
   pts.push([cx + Math.cos(aTipR) * rOuter, cy + Math.sin(aTipR) * rOuter]);
   pts.push([cx + Math.cos(aPitchR) * rPitch, cy + Math.sin(aPitchR) * rPitch]);
   pts.push([cx + Math.cos(aRootR) * rRoot, cy + Math.sin(aRootR) * rRoot]);
  }
  let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
  for (let i = 1; i < pts.length; i++) d += ` L ${pts[i][0].toFixed(2)} ${pts[i][1].toFixed(2)}`;
  d += ' Z';
  const sectorStep = (Math.PI * 2) / spokes;
  const spokeHalfRad = (spokeHalfAngleDeg * Math.PI) / 180;
  const hubHalfRad = spokeHalfRad * 1.45;
  for (let s = 0; s < spokes; s++) {
   const startA = s * sectorStep, endA = (s + 1) * sectorStep;
   const outerA1 = startA + spokeHalfRad, outerA2 = endA - spokeHalfRad;
   const innerA1 = startA + hubHalfRad, innerA2 = endA - hubHalfRad;
   if (outerA2 > outerA1 && innerA2 > innerA1) {
    const ox1 = (cx + Math.cos(outerA1) * rRimInner).toFixed(2), oy1 = (cy + Math.sin(outerA1) * rRimInner).toFixed(2);
    const ox2 = (cx + Math.cos(outerA2) * rRimInner).toFixed(2), oy2 = (cy + Math.sin(outerA2) * rRimInner).toFixed(2);
    const ix2 = (cx + Math.cos(innerA2) * rHubOuter).toFixed(2), iy2 = (cy + Math.sin(innerA2) * rHubOuter).toFixed(2);
    const ix1 = (cx + Math.cos(innerA1) * rHubOuter).toFixed(2), iy1 = (cy + Math.sin(innerA1) * rHubOuter).toFixed(2);
    d += ` M ${ox1} ${oy1} A ${rRimInner} ${rRimInner} 0 0 1 ${ox2} ${oy2} L ${ix2} ${iy2} A ${rHubOuter} ${rHubOuter} 0 0 0 ${ix1} ${iy1} Z`;
   }
  }
  d += ` M ${(cx + rHubInner).toFixed(2)} ${cy.toFixed(2)} A ${rHubInner} ${rHubInner} 0 1 0 ${(cx - rHubInner).toFixed(2)} ${cy.toFixed(2)} A ${rHubInner} ${rHubInner} 0 1 0 ${(cx + rHubInner).toFixed(2)} ${cy.toFixed(2)} Z`;
  const midRimR = ((rRoot + rRimInner) * 0.5).toFixed(2);
  const bearingR = ((rHubOuter + rHubInner) * 0.52).toFixed(2);
  return `<path d="${d}" fill="url(#hdr-brushed-silver)" fill-rule="evenodd" stroke="url(#hdr-metal-rim)" stroke-width="1.15" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${midRimR}" stroke="rgba(255,255,255,0.34)" stroke-width="0.9" fill="none"/><circle cx="${cx}" cy="${cy}" r="${bearingR}" stroke="#E5B869" stroke-opacity="0.88" stroke-width="1.1" fill="none"/><circle cx="${cx}" cy="${cy}" r="${(rHubInner * 0.56).toFixed(2)}" fill="#E5B869"/>`;
 }
 function computeMeshingPhase(contactDeg, z1, z2) {
  const pitch1 = 360 / z1, pitch2 = 360 / z2;
  const frac1 = (((contactDeg % pitch1) + pitch1) % pitch1) / pitch1;
  const desiredContact2 = contactDeg + 180;
  return +(desiredContact2 - (0.5 - frac1) * pitch2).toFixed(2);
 }
 function buildDialTicks(cx, cy, rInner, rMinor, rMajor, count) {
  let minor = '', major = '';
  for (let i = 0; i < count; i++) {
   const a = i / count * Math.PI * 2, cos = Math.cos(a), sin = Math.sin(a), isMajor = i % 6 === 0, rOut = isMajor ? rMajor : rMinor;
   const x1 = (cx + cos * rInner).toFixed(2), y1 = (cy + sin * rInner).toFixed(2), x2 = (cx + cos * rOut).toFixed(2), y2 = (cy + sin * rOut).toFixed(2);
   if (isMajor) major += `M ${x1} ${y1} L ${x2} ${y2} `; else minor += `M ${x1} ${y1} L ${x2} ${y2} `;
  }
  return { minor, major };
 }
 const DIAL_CX = 110, DIAL_CY = 118;
 const masterCfg = { teeth: 16, rRoot: 22.4, rPitch: 26.0, rOuter: 29.2, rRimInner: 17.8, rHubOuter: 9.0, rHubInner: 4.5, spokes: 5, spokeHalfAngleDeg: 6.4 };
 const pinionCfg = { teeth: 10, rRoot: 12.8, rPitch: 16.25, rOuter: 19.2, rRimInner: 9.6, rHubOuter: 5.5, rHubInner: 2.6, spokes: 4, spokeHalfAngleDeg: 8.2 };
 const g1 = { x: 97.5, y: DIAL_CY };
 const centerDist = 42.9, radUp = -41 * Math.PI / 180, radDown = 41 * Math.PI / 180;
 const g2 = { x: +(g1.x + Math.cos(radUp) * centerDist).toFixed(2), y: +(g1.y + Math.sin(radUp) * centerDist).toFixed(2) };
 const g3 = { x: +(g1.x + Math.cos(radDown) * centerDist).toFixed(2), y: +(g1.y + Math.sin(radDown) * centerDist).toFixed(2) };
 const phaseG2 = computeMeshingPhase(-41, 16, 10), phaseG3 = computeMeshingPhase(41, 16, 10);
 const ticks = buildDialTicks(DIAL_CX, DIAL_CY, 64.5, 67.2, 70.0, 72);
 let gearMasterEl = null, gearUpperEl = null, gearLowerEl = null, arcOuterEl = null, arcInnerEl = null;
 if (emblemHost) {
  emblemHost.innerHTML = '<img class="header-emblem-img" src="/assets/mark.png?v=7" width="44" height="44" alt="">';
  gearMasterEl = document.getElementById('hdr-gear-master');
  gearUpperEl = document.getElementById('hdr-gear-upper');
  gearLowerEl = document.getElementById('hdr-gear-lower');
  arcOuterEl = document.getElementById('hdr-arc-outer');
  arcInnerEl = document.getElementById('hdr-arc-inner');
 }
 let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
 const pointer = { targetX: 0.72, targetY: 0.36, x: 0.72, y: 0.36 };
 const silkPlanes = [{ yAnchor: 0.24, amp: 0.085, freq: 2.1, speed: 0.42, phase: 0.0, thickness: 0.20, fillTop: 'rgba(180, 184, 196, 0.075)', fillBottom: 'rgba(24, 26, 34, 0.01)', rimColor: 'rgba(229, 184, 105, 0.28)', rimWidth: 1.2 }, { yAnchor: 0.38, amp: 0.095, freq: 1.85, speed: -0.34, phase: 1.7, thickness: 0.24, fillTop: 'rgba(148, 152, 168, 0.065)', fillBottom: 'rgba(14, 15, 22, 0.01)', rimColor: 'rgba(212, 212, 216, 0.22)', rimWidth: 1.0 }, { yAnchor: 0.54, amp: 0.08, freq: 2.35, speed: 0.38, phase: 3.1, thickness: 0.22, fillTop: 'rgba(229, 184, 105, 0.055)', fillBottom: 'rgba(12, 13, 18, 0.01)', rimColor: 'rgba(229, 184, 105, 0.32)', rimWidth: 1.15 }];
 const CONTOUR_COUNT = 22, SEGMENTS = 72;
 const contours = Array.from({ length: CONTOUR_COUNT }, (_, i) => {
  const norm = i / (CONTOUR_COUNT - 1), isGoldAccent = i % 5 === 2;
  return { norm, baseYFrac: 0.18 + norm * 0.54, phase: norm * Math.PI * 2.4, speed: 0.48 + i % 4 * 0.09, isGoldAccent, alpha: isGoldAccent ? 0.22 + Math.sin(norm * Math.PI) * 0.18 : 0.08 + Math.sin(norm * Math.PI) * 0.16, lineWidth: isGoldAccent ? 1.15 : 0.85 };
 });
 function resizeCanvas() {
  if (!canvas || !ctx) return;
  width = Math.max(canvas.clientWidth || 1920, 1); height = Math.max(canvas.clientHeight || 1080, 1); dpr = Math.min(window.devicePixelRatio || 1, touchScreen ? 1 : 2);
  canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
 }
 function evalContourPoint(contour, u, time, mx, my) {
  const x = width * (0.24 + u * 0.84);
  const slopeLift = -u * height * 0.11;
  const harmonic1 = Math.sin(u * 4.4 - time * contour.speed + contour.phase);
  const harmonic2 = Math.cos(u * 2.6 + time * 0.32 - contour.norm * 3.1);
  const crestEnvelope = Math.sin(u * Math.PI);
  const waveY = (harmonic1 * height * 0.048 + harmonic2 * height * 0.032) * (0.45 + crestEnvelope * 0.75);
  const y = height * contour.baseYFrac + slopeLift + waveY + my * (0.25 + contour.norm * 0.55) + mx * 0.12 * (contour.norm - 0.5);
  return { x: x + mx * (0.15 + u * 0.45), y };
 }
 let startTime = performance.now();
 function masterAnimationLoop(now) {
  const elapsedSec = (now - startTime) * 0.001;
  const aMaster = elapsedSec * 54 % 360, aPinion = elapsedSec * -86.4 % 360, aOuterArc = elapsedSec * 24 % 360, aInnerArc = elapsedSec * -16 % 360;
  if (gearMasterEl) gearMasterEl.setAttribute('transform', `rotate(${aMaster.toFixed(2)}, ${g1.x}, ${g1.y})`);
  if (gearUpperEl) gearUpperEl.setAttribute('transform', `rotate(${(phaseG2 + aPinion).toFixed(2)}, ${g2.x}, ${g2.y})`);
  if (gearLowerEl) gearLowerEl.setAttribute('transform', `rotate(${(phaseG3 + aPinion).toFixed(2)}, ${g3.x}, ${g3.y})`);
  if (arcOuterEl) arcOuterEl.setAttribute('transform', `rotate(${aOuterArc.toFixed(2)}, ${DIAL_CX}, ${DIAL_CY})`);
  if (arcInnerEl) arcInnerEl.setAttribute('transform', `rotate(${aInnerArc.toFixed(2)}, ${DIAL_CX}, ${DIAL_CY})`);
  if (canvas && ctx && width > 0 && height > 0 && heroOnScreen) {
   pointer.x += (pointer.targetX - pointer.x) * 0.045;
   pointer.y += (pointer.targetY - pointer.y) * 0.045;
   const mx = (pointer.x - 0.5) * 64, my = (pointer.y - 0.5) * 48;
   ctx.fillStyle = '#050507'; ctx.fillRect(0, 0, width, height);
   const glowX = width * 0.76 + mx * 0.6, glowY = height * 0.36 + my * 0.5, glowR = Math.max(width, height) * 0.52;
   const ambientGrad = ctx.createRadialGradient(glowX, glowY, 12, glowX, glowY, glowR);
   ambientGrad.addColorStop(0, 'rgba(229, 184, 105, 0.095)'); ambientGrad.addColorStop(0.45, 'rgba(160, 166, 182, 0.055)'); ambientGrad.addColorStop(1, 'rgba(5, 5, 7, 0)');
   ctx.fillStyle = ambientGrad; ctx.fillRect(0, 0, width, height);
   for (const plane of silkPlanes) {
    const topPts = [], botPts = [];
    for (let j = 0; j <= SEGMENTS; j++) {
      const u = j / SEGMENTS;
      const x = width * (0.28 + u * 0.80) + mx * (0.2 + u * 0.4);
      const wave = Math.sin(u * plane.freq * Math.PI - elapsedSec * plane.speed + plane.phase) * height * plane.amp + Math.cos(u * 3.1 + elapsedSec * 0.28 + plane.phase) * height * 0.025;
      const slope = -u * height * 0.12;
      const yTop = height * plane.yAnchor + slope + wave + my * 0.3;
      const localThick = height * plane.thickness * (0.65 + 0.35 * Math.sin(u * Math.PI + elapsedSec * 0.3));
      topPts.push({ x, y: yTop }); botPts.push({ x, y: yTop + localThick });
    }
    ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y);
    for (let j = 1; j <= SEGMENTS; j++) ctx.lineTo(topPts[j].x, topPts[j].y);
    for (let j = SEGMENTS; j >= 0; j--) ctx.lineTo(botPts[j].x, botPts[j].y);
    ctx.closePath();
    const planeGrad = ctx.createLinearGradient(width * 0.32, height * 0.16, width * 0.98, height * 0.72);
    planeGrad.addColorStop(0, 'rgba(5, 5, 7, 0)'); planeGrad.addColorStop(0.35, plane.fillTop); planeGrad.addColorStop(0.85, plane.fillBottom); planeGrad.addColorStop(1, 'rgba(5, 5, 7, 0)');
    ctx.fillStyle = planeGrad; ctx.fill();
    ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y); for (let j = 1; j <= SEGMENTS; j++) ctx.lineTo(topPts[j].x, topPts[j].y);
    const rimGrad = ctx.createLinearGradient(width * 0.28, 0, width, 0);
    rimGrad.addColorStop(0, 'rgba(229, 184, 105, 0)'); rimGrad.addColorStop(0.32, plane.rimColor); rimGrad.addColorStop(0.85, plane.rimColor); rimGrad.addColorStop(1, 'rgba(229, 184, 105, 0)');
    ctx.strokeStyle = rimGrad; ctx.lineWidth = plane.rimWidth; ctx.stroke();
   }
   for (const contour of contours) {
    ctx.beginPath();
    for (let j = 0; j <= SEGMENTS; j++) {
     const u = j / SEGMENTS, pt = evalContourPoint(contour, u, elapsedSec, mx, my);
     if (j === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
    }
    const rgb = contour.isGoldAccent ? '229, 184, 105' : '212, 212, 216';
    const strokeGrad = ctx.createLinearGradient(width * 0.24, 0, width * 1.04, 0);
    strokeGrad.addColorStop(0, `rgba(${rgb}, 0)`); strokeGrad.addColorStop(0.24, `rgba(${rgb}, ${(contour.alpha * 0.55).toFixed(3)})`); strokeGrad.addColorStop(0.64, `rgba(${rgb}, ${contour.alpha.toFixed(3)})`); strokeGrad.addColorStop(0.92, `rgba(${rgb}, ${(contour.alpha * 0.65).toFixed(3)})`); strokeGrad.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.strokeStyle = strokeGrad; ctx.lineWidth = contour.lineWidth; ctx.stroke();
   }
  }
  requestAnimationFrame(masterAnimationLoop);
 }
 function updateLondonTime() {
  try {
   const now = new Date();
   const timeStr = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now);
   const tzPart = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'short' }).formatToParts(now).find(part => part.type === 'timeZoneName');
   const readout = `LDN ${timeStr} ${tzPart ? tzPart.value : 'GMT'}`;
   const desktopClock = document.getElementById('london-time-desktop');
   const mobileClock = document.getElementById('london-time-mobile');
   if (desktopClock) desktopClock.textContent = readout;
   if (mobileClock) mobileClock.textContent = readout;
  } catch {}
 }
 const mobileToggle = document.getElementById('mobile-menu-toggle');
 const mobileDrawer = document.getElementById('mobile-drawer');
 const iconHamburger = document.getElementById('icon-hamburger');
 const iconClose = document.getElementById('icon-close');
 function closeMobileDrawer() {
  if (!mobileDrawer || mobileDrawer.classList.contains('hidden')) return;
  mobileDrawer.classList.add('hidden');
  iconHamburger?.classList.remove('hidden');
  iconClose?.classList.add('hidden');
  mobileToggle?.setAttribute('aria-expanded', 'false');
 }
 if (mobileToggle && mobileDrawer) {
  mobileToggle.dataset.bound = '1';
  mobileToggle.addEventListener('click', () => {
   const willOpen = mobileDrawer.classList.contains('hidden');
   mobileDrawer.classList.toggle('hidden');
   iconHamburger?.classList.toggle('hidden');
   iconClose?.classList.toggle('hidden');
   mobileToggle.setAttribute('aria-expanded', String(willOpen));
  });
 }
 const toast = document.getElementById('nav-toast');
 const toastText = document.getElementById('nav-toast-text');
 let toastTimer = null;
 function showToast(msg) {
  if (!toast || !toastText) return;
  toastText.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
 }
 const navSections = { 'AI Solutions': 'practical-ai', 'Build a POC': 'build-poc', 'Custom Systems': 'custom-systems', 'Projects': 'selected-projects' };
 document.querySelectorAll('[data-nav-target]').forEach(btn => btn.addEventListener('click', () => {
  const target = btn.getAttribute('data-nav-target');
  closeMobileDrawer();
  const id = navSections[target];
  const section = id && document.getElementById(id);
  if (section) {
   section.scrollIntoView({ behavior: 'smooth', block: 'start' });
   return;
  }
  // Off the home page (e.g. Explainers) — go home and open that section.
  if (id) location.assign(`/#${id}`);
  else showToast(`“${target}” section will connect below in the full page`);
 }));
 if (route === '/' && location.hash) {
  const hashId = location.hash.slice(1);
  const hashSection = hashId && document.getElementById(hashId);
  if (hashSection) {
   requestAnimationFrame(() => hashSection.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
 }
 document.getElementById('selected-projects-link')?.addEventListener('click', () => document.getElementById('selected-projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
 document.getElementById('scroll-explore-btn')?.addEventListener('click', () => document.getElementById('practical-ai')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
 const modal = document.getElementById('consultation-modal');
 const backdrop = document.getElementById('modal-backdrop');
 const closeBtn = document.getElementById('modal-close-btn');
 const doneBtn = document.getElementById('modal-done-btn');
 const bookingForm = document.getElementById('booking-form');
 const confirmationEl = document.getElementById('booking-confirmation');
 const confirmationDetails = document.getElementById('confirmation-details');
 const formatButtons = [...document.querySelectorAll('.format-choice')];
 let chosenFormat = 'Meet in London';
 // On the public site the consultation form opens the visitor's email app, like the Contact page.
 const consultNote = document.querySelector('.consult-note');
 if (consultNote) consultNote.textContent = config.launch ? 'This opens your email app. Nothing is sent until you press Send there.' : 'Preview only. No email is sent from this modal.';
 const consultSubmit = document.querySelector('.consult-submit');
 if (consultSubmit && config.launch) consultSubmit.innerHTML = 'Send this enquiry<span>→</span>';
 function openModal() {
  if (!modal) return;
  closeMobileDrawer();
  bookingForm?.classList.remove('hidden');
  confirmationEl?.classList.add('hidden');
  modal.classList.remove('hidden');
  modal.classList.add('is-open');
 }
 function closeModal() {
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('is-open');
 }
 document.querySelectorAll('[data-open-modal="true"]').forEach(btn => btn.addEventListener('click', openModal));
 closeBtn?.addEventListener('click', closeModal);
 doneBtn?.addEventListener('click', closeModal);
 backdrop?.addEventListener('click', closeModal);
 window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeModal();
 });
 formatButtons.forEach(btn => btn.addEventListener('click', () => {
  chosenFormat = btn.getAttribute('data-meeting-format') || 'Meet in London';
  formatButtons.forEach(b => b.classList.toggle('is-active', b === btn));
 }));
 bookingForm?.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('input-name')?.value.trim() || 'there';
  const email = document.getElementById('input-email')?.value.trim();
  const companyRaw = document.getElementById('input-company')?.value.trim();
  const goal = document.getElementById('input-goal')?.value.trim();
  const company = companyRaw ? ` from ${companyRaw}` : '';
  if (config.launch) {
   const lines = ['Name: ' + name, 'Email: ' + email, companyRaw ? 'Business: ' + companyRaw : '', 'Meeting format: ' + chosenFormat, goal ? 'About: ' + goal : '', '', 'Sent from the Solved by Automation website.'].filter(Boolean);
   const subject = 'Consultation request' + (companyRaw ? ` — ${companyRaw}` : '');
   location.href = `mailto:${config.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
   const confHeading = confirmationEl?.querySelector('h3');
   if (confHeading) confHeading.textContent = 'Your email app should have opened';
   if (confirmationDetails) confirmationDetails.textContent = `Thanks, ${name}${company}. Your request is ready in your email app. Press Send there and we’ll reply.`;
  } else {
   const confHeading = confirmationEl?.querySelector('h3');
   if (confHeading) confHeading.textContent = 'Nothing has been sent';
   if (confirmationDetails) confirmationDetails.textContent = `Thanks, ${name}${company}. This preview does not send anything. Nothing was saved and no booking was made.`;
  }
  bookingForm.classList.add('hidden');
  confirmationEl?.classList.remove('hidden');
  bookingForm.reset();
 });
 window.addEventListener('mousemove', e => {
  if (canvas) {
   const rect = canvas.getBoundingClientRect();
   pointer.targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
   pointer.targetY = (e.clientY - rect.top) / Math.max(rect.height, 1);
  } else {
   pointer.targetX = e.clientX / Math.max(window.innerWidth, 1);
   pointer.targetY = e.clientY / Math.max(window.innerHeight, 1);
  }
 }, { passive: true });
 window.addEventListener('touchmove', e => {
  if (e.touches && e.touches[0]) {
   if (canvas) {
    const rect = canvas.getBoundingClientRect();
    pointer.targetX = (e.touches[0].clientX - rect.left) / Math.max(rect.width, 1);
    pointer.targetY = (e.touches[0].clientY - rect.top) / Math.max(rect.height, 1);
   } else {
    pointer.targetX = e.touches[0].clientX / Math.max(window.innerWidth, 1);
    pointer.targetY = e.touches[0].clientY / Math.max(window.innerHeight, 1);
   }
  }
 }, { passive: true });
 updateLondonTime();
 setInterval(updateLondonTime, 1000);
 window.addEventListener('resize', resizeCanvas);
 resizeCanvas();
 requestAnimationFrame(masterAnimationLoop);
}

function setupPhone(form) {form.querySelectorAll('[name="phonePermission"]').forEach(input=>input.addEventListener('change',()=>{const yes=$('[name="phonePermission"]:checked',form).value==='true'; $('#phone-field',form).hidden=!yes; $('[name="phone"]',form).required=yes;}));}
function readForm(form) {const data = new FormData(form);return {...Object.fromEntries(data), services:data.getAll('services'),phonePermission:data.get('phonePermission')==='true',phone:data.get('phone') || ''};}
function context() {try{return JSON.parse(sessionStorage.getItem('beyond-questionnaire')) || {};}catch{return {};}}
async function submit(form, endpoint, body) {
 const message=$('.form-message',form), button=$('[type="submit"]',form);
 button.disabled=true; message.textContent='Sending…'; message.className='form-message';
 form.dataset.requestId ||= crypto.randomUUID();
 try {const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':form.dataset.requestId},body:JSON.stringify(body)});const data=await res.json();if(!res.ok)throw new Error(data.error || 'Please try again.');message.classList.add('success');
 if(data.status==='preview') message.textContent=form.id==='consult-form'?(form.dataset.timeNote || 'Saved on this Mac. No time is booked, and no email was sent.'):data.message;
 else if(data.status==='confirmed'){message.textContent=`Your consultation is confirmed for ${new Intl.DateTimeFormat('en-GB',{dateStyle:'full',timeStyle:'short',timeZone:'Europe/London'}).format(new Date(data.start))} (UK time). Check your email for the meeting link.`;sessionStorage.removeItem('beyond-questionnaire');}
 else message.textContent=form.id==='consult-form'?(form.dataset.timeNote || 'Your request has been sent. No time is booked until we reply.'):'Your enquiry has been sent. Check your inbox for your confirmation.';
 if(form.id==='consult-form' && (data.status==='preview' || data.status==='sent')) {delete form.dataset.requestedStart; form.dispatchEvent(new Event('consult-reset'));}
 form.reset(); const phone=$('#phone-field',form); if(phone)phone.hidden=true; const phoneInput=$('[name="phone"]',form);if(phoneInput)phoneInput.required=false;
 delete form.dataset.requestId;
 if(data.status==='confirmed') {button.hidden=true;document.querySelectorAll('.slot').forEach(s=>s.disabled=true);}
 }catch(e){message.classList.add('error');message.textContent=e.message; if(form.id==='consult-form')form.dispatchEvent(new Event('consult-refresh'));}finally{button.disabled=form.id==='consult-form' && form.dataset.mode!=='callback' && !form.dataset.requestedStart;}
}
const enquiry=$('#enquiry-form');
if(enquiry){setupPhone(enquiry);const selected=currentServiceId(new URLSearchParams(location.search).get('service'));enquiry.querySelectorAll('[name="services"]').forEach(input=>input.checked=input.value===selected);
 enquiry.addEventListener('submit',e=>{e.preventDefault();const body=readForm(enquiry);if(!body.services.length) body.services=['unsure'];if(config.launch){const summary = ['Name: '+body.name,'Business: '+body.business,'Email: '+body.email,'Services: '+body.services.map(id=>services.find(s=>s[0]===currentServiceId(id))?.[2]).join(', '),'Business type: '+body.businessType,'What I would like to improve: '+body.improvements,'Telephone permission: '+(body.phonePermission?'Yes':'No'),...(body.phonePermission?['Telephone: '+body.phone]:[])].join('\n\n');location.href='mailto:'+encodeURIComponent(config.contactEmail)+'?subject='+encodeURIComponent('Solved by Automation enquiry')+'&body='+encodeURIComponent(summary);$('.form-message',enquiry).textContent='Press Send in your email app to send your enquiry. If it hasn’t opened, email '+config.contactEmail+' directly.';return;}submit(enquiry,'/api/enquiries',body);});
 $('#continue-booking').addEventListener('click',()=>{const data=readForm(enquiry);try{sessionStorage.setItem('beyond-questionnaire',JSON.stringify({services:data.services,businessType:data.businessType,improvements:data.improvements}));}catch{}location.href='/book';});
 enquiry.addEventListener('input',()=>delete enquiry.dataset.requestId);
}
const CALL_HOURS = [9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5];
const CALL_TIMES = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30'];
function londonParts(date) {return Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',weekday:'short',hourCycle:'h23'}).formatToParts(date).filter(part=>part.type!=='literal').map(part=>[part.type,part.value]));}
function atLondon(year, month, day, hour, minute) {let guess = Date.UTC(year, month-1, day, hour, minute); for (let i=0;i<3;i++) {const part=londonParts(new Date(guess)); const got=Date.UTC(+part.year,+part.month-1,+part.day,+part.hour,+part.minute); const want=Date.UTC(year, month-1, day, hour, minute); if (got===want) return new Date(guess); guess += want-got;} return new Date(guess);}
function dayKey(year, month, day) {return `${year}-${month}-${String(day).padStart(2,'0')}`;}
function keyOf(date) {const part=londonParts(date); return dayKey(part.year, part.month, part.day);}
const consultForm=$('#consult-form');
if(consultForm){const saved=context();const jobs=(saved.services||[]).map(currentServiceId).filter(id=>services.some(s=>s[0]===id));const named=jobs.filter(id=>id!=='unsure');const note=$('#booking-context');if(note)note.textContent=named.length?`From your enquiry: ${named.map(id=>services.find(s=>s[0]===id)[2]).join(', ')}`:'';if(saved.improvements)$('[name="improvements"]',consultForm).value=saved.improvements;if(jobs.includes('tool'))consultForm.querySelector('[name="way"][value="tool"]').checked=true;if(jobs.includes('visit'))consultForm.querySelector('[name="way"][value="visit"]').checked=true;
 const diary=$('#diary'), hours=$('#hours'), hourList=$('#hour-list'), hoursLabel=$('#hours-label'), chosen=$('#chosen-time'), bookButton=$('[type="submit"]',consultForm);
 let liveSlots=null, taken=new Set();
 if(config.schedulingConnected){try{const res=await fetch('/api/availability');const data=await res.json();if(data.connected)liveSlots=data.slots.map(slot=>({id:slot.id,start:new Date(slot.start)})).filter(slot=>slot.start.getTime()>Date.now());}catch{}}
 async function loadTaken(){try{const data=await (await fetch('/api/taken')).json();taken=new Set((data.starts||[]).filter(start=>Number.isFinite(Date.parse(start))).map(start=>new Date(start).toISOString()));}catch{taken=new Set();}}
 await loadTaken();
 const nowParts=londonParts(new Date());
 let view={y:+nowParts.year,m:+nowParts.month}, focus=null, selected=null;
 const weekdayIndex={Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6};
 function hoursFor(year, month, day) {const weekday=londonParts(atLondon(year, month, day, 12, 0)).weekday; if(weekday==='Sat'||weekday==='Sun')return []; if(liveSlots)return liveSlots.filter(slot=>keyOf(slot.start)===dayKey(year, month, day)).map(slot=>slot.start); return CALL_HOURS.map(hour=>atLondon(year, month, day, Math.floor(hour), hour%1?30:0)).filter(date=>date.getTime()>Date.now()+30*60*1000);}
 function timeLabel(date) {return new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Europe/London'}).format(date);}
 function dateLabel(date) {return new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'Europe/London'}).format(date);}
 function paintHours() {if(!focus){hours.hidden=true;return;} const list=hoursFor(focus.y, focus.m, focus.d); hours.hidden=false; hoursLabel.textContent=dateLabel(atLondon(focus.y, focus.m, focus.d, 12, 0)); hourList.innerHTML=list.length?list.map(date=>{const held=taken.has(date.toISOString()); const pressed=!held&&selected&&selected.getTime()===date.getTime(); return `<button type="button" class="slot${held?' is-taken':''}" data-start="${date.toISOString()}" ${held?'disabled':''} aria-pressed="${pressed?'true':'false'}"${held?` aria-label="${timeLabel(date)}, already booked"`:''}>${timeLabel(date)}</button>`;}).join(''):'<p class="small-copy">No times left on this day.</p>'; hourList.querySelectorAll('.slot:not(:disabled)').forEach(button=>button.addEventListener('click',()=>{selected=new Date(button.dataset.start); consultForm.dataset.requestedStart=selected.toISOString(); bookButton.disabled=false; chosen.textContent=`${dateLabel(selected)} at ${timeLabel(selected)}`; paintHours();}));}
 function paint() {const today=londonParts(new Date()); const todayKey=dayKey(today.year, today.month, today.day); const first=londonParts(atLondon(view.y, view.m, 1, 12, 0)).weekday; const offset=weekdayIndex[first]??0; const count=new Date(Date.UTC(view.y, view.m, 0)).getUTCDate(); const cells=[]; for(let i=0;i<offset;i++)cells.push('<span></span>'); for(let day=1;day<=count;day++){const open=hoursFor(view.y, view.m, day).length>0; const key=dayKey(view.y, view.m, day); const pressed=focus&&dayKey(focus.y, focus.m, focus.d)===key; cells.push(`<button type="button" class="day${key===todayKey?' is-today':''}" data-day="${day}" ${open?'':'disabled'} aria-pressed="${pressed?'true':'false'}">${day}</button>`);} const earliest={y:+today.year,m:+today.month}; const latestMonth=new Date(Date.UTC(+today.year, +today.month-1+2, 1)); const latest={y:latestMonth.getUTCFullYear(),m:latestMonth.getUTCMonth()+1}; diary.innerHTML=`<div class="diary-head"><h2>${esc(new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(view.y, view.m-1, 1))))}</h2><div class="diary-nav"><button type="button" id="diary-prev" aria-label="Previous month" ${view.y===earliest.y&&view.m===earliest.m?'disabled':''}>‹</button><button type="button" id="diary-next" aria-label="Next month" ${view.y===latest.y&&view.m===latest.m?'disabled':''}>›</button></div></div><div class="diary-grid"><span class="dow">Mo</span><span class="dow">Tu</span><span class="dow">We</span><span class="dow">Th</span><span class="dow">Fr</span><span class="dow">Sa</span><span class="dow">Su</span>${cells.join('')}</div><p class="small-copy diary-key">Choose a highlighted day, then a time. All times are UK time.</p>`;
  $('#diary-prev').addEventListener('click',()=>{const next=new Date(Date.UTC(view.y, view.m-2, 1)); view={y:next.getUTCFullYear(),m:next.getUTCMonth()+1}; paint();});
  $('#diary-next').addEventListener('click',()=>{const next=new Date(Date.UTC(view.y, view.m, 1)); view={y:next.getUTCFullYear(),m:next.getUTCMonth()+1}; paint();});
  diary.querySelectorAll('.day:not(:disabled)').forEach(button=>button.addEventListener('click',()=>{focus={y:view.y,m:view.m,d:+button.dataset.day}; paint(); paintHours();}));}
 function firstOpenDay(){const t=londonParts(new Date()); let y=+t.year,m=+t.month,d=+t.day; for(let i=0;i<92;i++){if(hoursFor(y,m,d).length)return {y,m,d}; const n=new Date(Date.UTC(y,m-1,d+1)); y=n.getUTCFullYear(); m=n.getUTCMonth()+1; d=n.getUTCDate();} return null;}
 const firstOpen=firstOpenDay(); if(firstOpen){focus=firstOpen; view={y:firstOpen.y,m:firstOpen.m};}
 paint(); paintHours();
 const bookHeading=$('#book-heading'), callbackNote=$('#callback-note');
 let mode='slot';
 const preferredDay=consultForm.querySelector('[name="preferredDay"]'), preferredTime=consultForm.querySelector('[name="preferredTime"]'), callbackWhen=$('#callback-when');
 function preferenceDays(){if(preferredDay.options.length>1)return; const start=londonParts(new Date()); let y=+start.year,m=+start.month,d=+start.day; const options=[]; for(let i=0;options.length<10&&i<24;i++){const next=new Date(Date.UTC(y,m-1,d+1)); y=next.getUTCFullYear(); m=next.getUTCMonth()+1; d=next.getUTCDate(); const at=atLondon(y,m,d,12,0); if(['Sat','Sun'].includes(londonParts(at).weekday))continue; options.push(`<option value="${dayKey(y,m,d)}">${esc(dateLabel(at))}</option>`);} preferredDay.insertAdjacentHTML('beforeend',options.join(''));}
 function instantFromKey(key, time){const [y,m,d]=key.split('-').map(Number); const [hour,minute]=time.split(':').map(Number); return atLondon(y,m,d,hour,minute);}
 function renderPreferenceTimes(){const current=preferredTime.value; preferredTime.innerHTML='<option value="">Choose a time</option>'+CALL_TIMES.map(time=>{const held=Boolean(preferredDay.value)&&taken.has(instantFromKey(preferredDay.value,time).toISOString()); return `<option value="${time}">${time}${held?' · booked':''}</option>`;}).join(''); preferredTime.value=CALL_TIMES.includes(current)?current:''; return warnIfHeld();}
 function warnIfHeld(){const message=$('.form-message',consultForm); const held=mode==='callback'&&preferredDay.value&&preferredTime.value&&taken.has(instantFromKey(preferredDay.value,preferredTime.value).toISOString()); if(!held){if(message.textContent==='That time is already booked. Choose another.'){message.textContent=''; message.className='form-message';} return false;} message.className='form-message error'; message.textContent='That time is already booked. Choose another.'; return true;}
 function setMode(next){mode=next; consultForm.dataset.mode=next; const callback=next==='callback'; $('#mode-slot').setAttribute('aria-pressed',String(!callback)); $('#mode-callback').setAttribute('aria-pressed',String(callback)); diary.hidden=callback; callbackNote.hidden=!callback; callbackWhen.hidden=!callback; preferredDay.required=callback; preferredTime.required=callback; if(callback){hours.hidden=true; preferenceDays(); renderPreferenceTimes();} else if(focus)paintHours(); bookHeading.textContent=callback?'Ask for a call back':'Request this time'; bookButton.textContent=callback?'Ask for a call back':'Request this time'; bookButton.disabled=!callback&&!selected; chosen.textContent=callback?'Tell us the day and time you prefer.':selected?`${dateLabel(selected)} at ${timeLabel(selected)}`:'Choose a day, then a time.';}
 $('#mode-slot').addEventListener('click',()=>setMode('slot'));
 $('#mode-callback').addEventListener('click',()=>setMode('callback'));
 if(location.hash==='#callback')setMode('callback');
 preferredDay.addEventListener('change',renderPreferenceTimes);
 preferredTime.addEventListener('change',()=>warnIfHeld());
 consultForm.addEventListener('consult-reset',async()=>{selected=null; focus=null; delete consultForm.dataset.requestedStart; hours.hidden=true; await loadTaken(); paint(); setMode('slot');});
 consultForm.addEventListener('consult-refresh',async()=>{await loadTaken(); paint(); if(focus)paintHours(); if(mode==='callback')renderPreferenceTimes();});
 consultForm.addEventListener('input',()=>delete consultForm.dataset.requestId);
 consultForm.addEventListener('submit',e=>{e.preventDefault();const callback=mode==='callback';if(!callback&&!selected){const message=$('.form-message',consultForm);message.className='form-message error';message.textContent='Choose a time in the diary.';return;}const body=readForm(consultForm);if(callback&&(!body.preferredDay||!body.preferredTime)){const message=$('.form-message',consultForm);message.className='form-message error';message.textContent='Choose a preferred day and time.';return;}const way=body.way||'unsure';const chosenServices=[...new Set([...named,way])].slice(0,8);const callbackStart=callback?instantFromKey(body.preferredDay,body.preferredTime):null; if((callback&&taken.has(callbackStart.toISOString()))||(!callback&&taken.has(selected.toISOString()))){const message=$('.form-message',consultForm);message.className='form-message error';message.textContent='That time is already booked. Choose another.';return;}const when=callback?`${dateLabel(callbackStart)} at ${timeLabel(callbackStart)}`:`${dateLabel(selected)} at ${timeLabel(selected)}`;const payload={name:body.name,business:body.business,email:body.email,services:chosenServices.length?chosenServices:['unsure'],businessType:saved.businessType||'',improvements:body.improvements,phonePermission:true,phone:body.phone,website:body.website||''}; if(callback){payload.callbackWhen=when; payload.callbackStart=callbackStart.toISOString();} else payload.requestedStart=selected.toISOString();
  consultForm.dataset.timeNote=callback?(config.launch?`Your email app should open for a call back on ${when}. No time is booked.`:`Saved on this Mac as a call back for ${when}. That hour is held on this diary. No email was sent.`):(config.launch?`Your email app should open for ${when}. No time is booked until we reply.`:`Saved on this Mac for ${when}. That hour is held on this diary. No email was sent.`);
  if(config.launch){const wayName=way==='tool'?'A tool built for the work':way==='visit'?'A team in the office':'Decide on the call';const summary=['Name: '+payload.name,'Business: '+payload.business,'Email: '+payload.email,'Telephone: '+payload.phone,(callback?'Call back':'Phone call')+': '+when,'Way: '+wayName,'Talk about: '+payload.improvements].join('\n\n');location.href='mailto:'+encodeURIComponent(config.contactEmail)+'?subject='+encodeURIComponent(callback?'Ask for a call back':'Book a phone call')+'&body='+encodeURIComponent(summary);const message=$('.form-message',consultForm);message.className='form-message';message.textContent=consultForm.dataset.timeNote;return;}
  submit(consultForm,'/api/enquiries',payload);});
}
if(location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());

/* =========================================================
   EDIT THESE. Leave a field empty ('') and it is hidden.
   Add phone / whatsapp to show Call and WhatsApp buttons.
   ========================================================= */
const DEV = {
  name: 'Zahid Farooq Dar',
  first: 'Zahid',
  role: 'Backend Developer',
  location: 'Srinagar, Jammu and Kashmir, India',
  experience: '3+ years of experience',
  badge: 'C# · ASP.NET Core · SQL',
  available: 'Available for backend engineering & API architecture',
  intro: 'I build secure, scalable Web APIs and backend systems that power real products.',
  trust: '3+ years building REST APIs with .NET and Spring Boot',
  photos: [
    'https://media.licdn.com/dms/image/v2/D5603AQEyV4pm3LBJ3g/profile-displayphoto-crop_800_800/B56Zs6mM6lHYAI-/0/1766214653147?e=1798675200&v=beta&t=4i1VTCF1mZ6IpdKv4xqfPE25kNQcbStgMMODmqYzjpw',
    '/assets/developer/zahid.jpg'
  ],
  email: 'raahizaahid@gmail.com',
  phone: '',
  whatsapp: '',
  linkedin: 'https://www.linkedin.com/in/zahid-farooq-dar/',
  github: 'https://github.com/ZahidFarooqDar',
  tech: ['C#', 'ASP.NET Core', '.NET 8', 'SQL Server', 'MySQL', 'Redis', 'AWS S3', 'JWT', 'Stripe', 'Razorpay', 'Swagger', 'Spring Boot'],
  stats: [['3+', 'Years of experience'], ['.NET 6 / 8 / 10', 'Framework versions'], ['REST APIs', 'Web API development']],
  skills: {
    'Backend': ['C#', 'ASP.NET Core Web API', '.NET 6 / 8 / 10', 'Java', 'Spring Boot'],
    'Database': ['SQL Server', 'MySQL'],
    'Integrations': ['JWT', 'OAuth', 'Stripe', 'Razorpay'],
    'Cloud and tools': ['AWS S3', 'AWS SNS and SQS', 'Redis', 'Git', 'Postman', 'Swagger']
  },
  projects: [
    {
      tag: 'P2P Web App · Live Site',
      title: 'NearDrop',
      desc: 'Browser-to-browser peer-to-peer file sharing up to 100 MB and ephemeral chat powered by Angular and WebRTC.',
      tech: ['Angular', 'WebRTC', 'Live Website'],
      url: 'https://neardropservice.onrender.com/',
      cta: 'Visit Live Site',
      live: true
    },
    {
      tag: 'Flagship Platform',
      title: 'Core Vision',
      desc: 'Scalable educational platform backend powering course delivery, user authentication, and payment workflows.',
      tech: ['ASP.NET Core', 'SQL Server', 'REST API'],
      url: 'https://github.com/ZahidFarooqDar/CoreVision',
      cta: 'Open on GitHub',
      live: false
    },
    {
      tag: 'API & Payments',
      title: 'Payment & Auth Gateway',
      desc: 'Secure role-based authentication with JWT & OAuth paired with Stripe and Razorpay webhook integrations.',
      tech: ['C#', 'JWT / OAuth', 'Stripe & Razorpay'],
      url: 'https://github.com/ZahidFarooqDar',
      cta: 'Explore GitHub',
      live: false
    },
    {
      tag: 'Cloud Messaging',
      title: 'Async Event Pipeline',
      desc: 'High-throughput background processing and caching layer built with Redis, AWS S3, SNS, and SQS.',
      tech: ['AWS SNS / SQS', 'Redis', 'AWS S3'],
      url: 'https://github.com/ZahidFarooqDar',
      cta: 'Explore GitHub',
      live: false
    },
    {
      tag: 'Healthcare · Live Site',
      title: 'Valley Care Centre',
      desc: 'Chiropractic, hijama, acupuncture and massage clinic with Instagram booking.',
      tech: ['Healthcare', 'Live Website', 'Instagram Booking'],
      url: 'https://www.valleycarecentre.com/',
      cta: 'Visit Live Site',
      live: true
    },
    {
      tag: 'Food Brand · Live Site',
      title: 'Tabea Foods',
      desc: 'Homemade achaar (pickle) brand with products, reels, gallery and Instagram ordering.',
      tech: ['Food Brand', 'Product Showcase', 'Instagram Ordering'],
      url: 'https://static-sites-4zj2.onrender.com/tabea-foods',
      cta: 'Visit Website',
      live: true
    },
    {
      tag: 'Healthcare',
      title: 'Valley Care Centre (Demo)',
      desc: 'Chiropractic, hijama, acupuncture and massage clinic with Instagram booking.',
      tech: ['Healthcare', 'Clinic Web', 'Instagram Booking'],
      url: 'https://static-sites-4zj2.onrender.com/valley-care',
      cta: 'Visit Website',
      live: false
    },
    {
      tag: 'Education · Live Site',
      title: "The Scholar's Library",
      desc: '24x7 study space and reading room with 80+ cabins, WiFi, lockers, canteen and printing.',
      tech: ['Education', '24x7 Study Space', 'Facility Portal'],
      url: 'https://static-sites-4zj2.onrender.com/scholars-library',
      cta: 'Visit Website',
      live: true
    },
    {
      tag: 'Healthcare · Live Site',
      title: 'Mir Medicate',
      desc: 'Established pharmacy near Arwani Bridge, offering essential medicines and general physician consultation.',
      tech: ['Healthcare', 'Pharmacy', 'Consultation'],
      url: 'https://static-sites-4zj2.onrender.com/mir-medicate',
      cta: 'Visit Website',
      live: true
    },
    {
      tag: 'Fashion · Live Site',
      title: 'FLOCX FASHION',
      desc: 'Premium trendy kids wear for boys and girls, featuring the latest designs in Bijbehara.',
      tech: ['Fashion', 'Kidswear', 'WhatsApp Ordering'],
      url: 'https://static-sites-4zj2.onrender.com/flocx-fashion',
      cta: 'Visit Website',
      live: true
    },
    {
      tag: 'Restaurant · Live Site',
      title: 'Wah Kabab',
      desc: 'Restaurant website with menu, videos, gallery, reviews and table booking.',
      tech: ['Restaurant', 'Menu & Gallery', 'Table Booking'],
      url: 'https://static-sites-4zj2.onrender.com/wah-kabab',
      cta: 'Visit Website',
      live: true
    },
    {
      tag: 'Matrimony · Live Site',
      title: 'KHANDAR',
      desc: 'Matrimonial platform where profiles are backed by short interest videos.',
      tech: ['Matrimony', 'Video Profiles', 'Platform UI'],
      url: 'https://static-sites-4zj2.onrender.com/khandar',
      cta: 'Visit Website',
      live: true
    },
    {
      tag: 'Healthcare · Live Site',
      title: 'Aakash Unani & Ayurvedic',
      desc: 'Clinic website with treatments, doctor profile, online consultation and WhatsApp booking.',
      tech: ['Healthcare', 'Unani & Ayurvedic', 'WhatsApp Booking'],
      url: 'https://static-sites-4zj2.onrender.com/aakash-unani',
      cta: 'Visit Website',
      live: true
    }
  ],
  specialties: [
    { tag: '01 · Architecture', title: 'Clean RESTful Web APIs', desc: 'Designing versioned, documented ASP.NET Core & Spring Boot endpoints with Swagger, validation, and predictable error contracts.', tech: ['.NET 8 / 10', 'Spring Boot', 'Swagger'] },
    { tag: '02 · Data & Caching', title: 'Relational Data & Redis', desc: 'Schema design, query optimization, and low-latency distributed caching across SQL Server, MySQL, and Redis.', tech: ['SQL Server', 'MySQL', 'Redis'] },
    { tag: '03 · Security & Cloud', title: 'Auth, Payments & AWS', desc: 'Production-grade JWT/OAuth flows, PCI-compliant Stripe/Razorpay billing, and event-driven AWS queues.', tech: ['OAuth / JWT', 'AWS S3', 'SNS & SQS'] }
  ]
};
/* ========================================================= */

const $ = id => document.getElementById(id);
const clean = s => s.replace(/[^\d+]/g, '');
const say = t => { const e = $('toast'); e.textContent = t; e.classList.add('on'); setTimeout(() => e.classList.remove('on'), 2400); };
document.title = `${DEV.name} – ${DEV.role} | ${DEV.experience}`;

// Hero text
$('mark').textContent = DEV.name.split(' ').slice(0, 2).join(' ');
$('badge').textContent = DEV.badge;
$('l1').textContent = `Hi, I’m ${DEV.first}`;
$('l2').textContent = DEV.role;
$('avail').textContent = DEV.available;
$('intro').textContent = DEV.intro;
$('trust').textContent = DEV.trust;
$('csub').textContent = DEV.available + '. Reach out by email, LinkedIn or the form below.';
$('mq').innerHTML = [...DEV.tech, ...DEV.tech].map(t => `<span>${t}</span>`).join('');

// Portrait (tries each photo, falls back to initials)
$('av').textContent = DEV.name.split(' ').map(w => w[0]).slice(0, 2).join('');
(function tryPhoto(i) {
  if (i >= DEV.photos.length) return;
  const img = new Image(); img.alt = DEV.name; img.referrerPolicy = 'no-referrer';
  img.onload = () => { $('av').textContent = ''; $('av').appendChild(img); };
  img.onerror = () => tryPhoto(i + 1);
  img.src = DEV.photos[i];
})(0);

// Stats
$('stats').innerHTML = DEV.stats.map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('');

// Skills with filter
const cats = ['All', ...Object.keys(DEV.skills)];
function skills(cat) {
  $('tabs').innerHTML = cats.map(c => `<button type="button" role="tab" aria-selected="${c === cat}" class="tab ${c === cat ? 'on' : ''}" data-c="${c}">${c}</button>`).join('');
  const items = [];
  Object.entries(DEV.skills).forEach(([g, l]) => { if (cat === 'All' || cat === g) l.forEach(s => items.push([g, s])); });
  $('sk').innerHTML = items.map(([g, s], i) => `<div class="sc" style="animation-delay:${i * 30}ms"><small>${g}</small><b>${s}</b></div>`).join('');
}
skills('All');
$('tabs').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) skills(b.dataset.c); });

// Carousel builder (supports dynamic re-filtering)
const carTimers = {};
function carousel(trackId, dotsId, items, cls, withLink) {
  const track = $(trackId), dotsEl = $(dotsId);
  if (carTimers[trackId]) clearInterval(carTimers[trackId]);
  track.scrollLeft = 0;

  track.innerHTML = items.map(it => {
    const title = it.title.replace(/^(\S+)(.*)$/, (m, a, b) => a + (b ? '<span class="serif">' + b + '</span>' : ''));
    const action = withLink && it.url
      ? `<a class="btn b-lime" href="${it.url}" target="_blank" rel="noopener">${it.cta || 'Open'} ↗</a>`
      : `<button type="button" class="btn b-dark" data-topic="${it.title.replace(/"/g, '&quot;')}">Discuss this →</button>`;
    return `<article class="sl ${cls}"><div><span class="tag">${it.tag}</span><h3>${title}</h3><p>${it.desc}</p></div>
  <div class="sf"><div class="mt">${it.tech.map(t => `<span>${t}</span>`).join('')}</div>${action}</div></article>`;
  }).join('');

  dotsEl.innerHTML = items.map((_, i) => `<button type="button" class="dot ${i ? '' : 'on'}" data-i="${i}" aria-label="Go to slide ${i + 1}"></button>`).join('');

  const slides = [...track.children], dots = [...dotsEl.children];
  const step = () => (slides[0]?.offsetWidth || 300) + 20;

  track.onscroll = () => {
    const i = Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / step())));
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
  };
  dotsEl.onclick = e => {
    const d = e.target.closest('[data-i]');
    if (d) track.scrollTo({ left: d.dataset.i * step(), behavior: 'smooth' });
  };

  carTimers[trackId] = setInterval(() => {
    if (!slides.length) return;
    const n = (dots.findIndex(d => d.classList.contains('on')) + 1) % slides.length;
    track.scrollTo({ left: n * step(), behavior: 'smooth' });
  }, 6000);

  ['pointerenter', 'touchstart'].forEach(ev =>
    track.addEventListener(ev, () => clearInterval(carTimers[trackId]), { passive: true, once: true })
  );
}

function renderProjects(filter) {
  const list = filter === 'live' ? DEV.projects.filter(p => p.live) : DEV.projects;
  carousel('pc', 'pd', list, 'dk', true);
}

renderProjects('all');
carousel('sc', 'sd', DEV.specialties, 'lt', false);

$('ptabs').addEventListener('click', e => {
  const btn = e.target.closest('[data-pf]');
  if (!btn) return;
  const f = btn.dataset.pf;
  [...$('ptabs').children].forEach(b => {
    const active = b.dataset.pf === f;
    b.classList.toggle('on', active);
    b.setAttribute('aria-selected', active);
  });
  renderProjects(f);
});

document.addEventListener('click', e => {
  const p = e.target.closest('[data-prev]'), n = e.target.closest('[data-next]');
  if (p || n) { const t = $((p || n).dataset.prev || (p || n).dataset.next); const s = t.children[0].offsetWidth + 20; t.scrollBy({ left: p ? -s : s, behavior: 'smooth' }); }
  const topic = e.target.closest('[data-topic]');
  if (topic) { $('fm').value = `Hi ${DEV.first}, I’d like to discuss: ${topic.dataset.topic}`; $('contact').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('fm').focus(), 600); }
});

// Contact cards
const I = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-12 7l-5 1.5L5 16a8 8 0 1 1 16-4z"/></svg>',
  in: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4v11H4zM6 3.5a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6zM10 9h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 3.4 0 4.4 2.2 4.4 5.4V20h-4v-5.2c0-1.4-.2-2.6-1.8-2.6s-2.2 1.2-2.2 2.6V20h-4z"/></svg>',
  git: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
};
const C = [];
if (DEV.email) C.push([I.mail, 'Email', DEV.email, 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(DEV.email), DEV.email]);
if (DEV.phone) C.push([I.phone, 'Call', DEV.phone, 'tel:' + clean(DEV.phone), DEV.phone]);
if (DEV.whatsapp) C.push([I.chat, 'WhatsApp', 'Chat with me', 'https://wa.me/' + clean(DEV.whatsapp), '']);
if (DEV.linkedin) C.push([I.in, 'LinkedIn', 'zahid-farooq-dar', DEV.linkedin, DEV.linkedin]);
if (DEV.github) C.push([I.git, 'GitHub', 'ZahidFarooqDar', DEV.github, DEV.github]);
if (DEV.location) C.push([I.pin, 'Location', DEV.location, 'https://maps.google.com/?q=' + encodeURIComponent(DEV.location), '']);
$('cons').innerHTML = C.map(([ic, l, v, h, cp]) => `<div class="con"><a class="main" href="${h}" ${h.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}><span class="ci">${ic}</span><span style="min-width:0"><small>${l}</small><b>${v}</b></span></a>${cp ? `<button type="button" class="cp" data-copy="${cp}">Copy</button>` : ''}</div>`).join('');
$('cons').addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied!'; say('Copied to clipboard'); setTimeout(() => b.textContent = 'Copy', 1600); } catch (_) { }
});

// Contact form -> opens Gmail compose directly with fields filled in
$('fine').textContent = DEV.email ? `Messages go to ${DEV.email}` : '';
$('cf').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('fn').value.trim(), m = $('fe').value.trim(), t = $('fm').value.trim();
  if (!n || !/^\S+@\S+\.\S+$/.test(m) || !t) { say('Please fill in your name, a valid email and a message'); return; }
  const to = encodeURIComponent(DEV.email || 'raahizaahid@gmail.com');
  const subject = encodeURIComponent('Portfolio enquiry from ' + n);
  const body = encodeURIComponent(`${t}

From: ${n}
Email: ${m}`);
  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`, '_blank', 'noopener');
  say('Opening Gmail…');
});

// Menu overlay
const ov = $('ov'), mb = $('mb');
const toggle = o => { ov.classList.toggle('on', o); mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
mb.onclick = () => toggle(true); $('mx').onclick = () => toggle(false);
ov.addEventListener('click', e => { if (e.target.tagName === 'A') toggle(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

// Reveal
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
document.querySelectorAll('.rv,section .ch,.stat').forEach(el => { if (!el.classList.contains('rv')) el.classList.add('rv'); io.observe(el); });
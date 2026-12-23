/* Renders data.js into the page. Edit content in data.js, not here. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P = SITE.projects, ul = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const link = (icon, label, url, cls = '') => `<a class="btn ${cls}" href="${url}" ${url[0] === '#' ? '' : 'target="_blank" rel="noopener"'}>${icon ? `<i class="${icon}"></i>` : ''}${esc(label)}</a>`;

/* Home */
$('#intro').innerHTML = `<span class="pill">Mechatronics Engineering, 2023–2027</span><h1>Koushik M<b>.</b></h1><p class="tagline">I give code a body and <u>circuits a brain</u>.</p>
<p class="lead">Robotics, embedded systems, IoT and Edge AI: from an interactive autonomous robot and heavy-duty robotic arms to smart monitoring systems.</p>
<div class="btns">${link('', 'See my builds', '#projects', 'main') + link('fa-brands fa-whatsapp', 'WhatsApp', SITE.links.whatsapp) + link('fa-brands fa-linkedin-in', 'LinkedIn', SITE.links.linkedin) + link('fa-brands fa-github', 'GitHub', SITE.links.github) + link('fa-solid fa-envelope', 'Email', 'mailto:' + SITE.email)}</div>`;
$('#frame').innerHTML = `<img src="${SITE.photo}" alt="Koushik M">` + [['🤖 Robotics','top:12%;left:-24px'],['🧠 Edge AI','bottom:20%;right:-20px'],['📡 IoT','bottom:-10px;left:30px']].map(([t,p]) => `<span class="chip" style="${p}">${t}</span>`).join('');
$('#stats').innerHTML = [[25,'+','projects across robotics, embedded, IoT and Edge AI'],[6,'+','events hosted, coordinated or trained'],[4,'','winner’s certificates'],[8,'','course certifications']].map(([n,s,l]) => `<div class="card"><b data-n="${n}" data-s="${s}">${n}${s}</b><span>${l}</span></div>`).join('');

/* Resume button beside the contact links */
const resumeBtn = () => `<a class="btn main" href="${SITE.resume}" download="Koushik_M_Resume.pdf"><i class="fa-solid fa-download"></i>Download resume</a>`;
if (SITE.resume) $('#intro .btns').insertAdjacentHTML('beforeend', resumeBtn());
/* preview hosts that block plain downloads offer their own save function */
let saver; window.claude?.use?.('downloads').then(d => saver = d);
document.addEventListener('click', e => { const a = e.target.closest?.('a[download]'); if (!a || !saver || !a.href.startsWith('data:')) return; e.preventDefault();
  const bytes = Uint8Array.from(atob(a.href.split(',')[1]), c => c.charCodeAt(0));
  saver.save({filename: a.download, data: new Blob([bytes], {type: 'application/pdf'})}).catch(() => {}); });

/* About */
$('#bio').innerHTML = '<h3>Curious, hands-on, eager to learn</h3>' + SITE.about.map(p => `<p>${esc(p)}</p>`).join('');
$('#edu').innerHTML = `<h3>Education</h3><p>B.E. in Mechatronics Engineering<br>The Oxford College of Engineering (VTU), Bengaluru</p><div><span class="cgpa">8.5</span> / 10 CGPA</div><p>Graduating 2027</p>`;
$('#skills').innerHTML = Object.entries(SITE.skills).map(([c, items]) => `<div class="card pad"><h3>${esc(c)}</h3>${items.map(([n, w]) => `<button class="tag" title="${esc(w)}" data-why="${esc(n + ': ' + w)}">${esc(n)}</button>`).join('')}<p class="why" aria-live="polite"></p></div>`).join('');

/* Cards */
const item = (attrs, img, meta, title, text, cls = '', mcls = 'meta') => `<button class="card item ${cls}" ${attrs}><span class="pic"><img src="${img}" alt="${esc(title)}" loading="lazy"></span><span class="txt"><span class="${mcls}">${esc(meta)}</span><strong>${esc(title)}</strong><span>${esc(text)}</span></span></button>`;

/* Projects */
const FILTERS = { All: () => true, Robots: p => p.domain === 'Autonomous Robotics', 'Robotic arms': p => p.domain === 'Manipulators & Arms', IoT: p => p.domain === 'IoT & Edge AI',
  AI: p => /WALL-E|LUNA|E-FARM|Cattle/.test(p.title), Vehicles: p => p.domain === 'RC & Mobility' };
const ORDER = ['WALL-E','BUJA','E-FARM','Hexapod','Drain-Gard','Pick and','Long-Range','Line Following','LUNA','Bluetooth','WiFi Controlled','WU-RC'];
const rank = p => ORDER.findIndex(k => p.title.includes(k));
const emoji = t => [['Water','💧'],['Home','🏠'],['Drows','😴'],['Women','🛡️'],['Fire','🔥'],['Maze','🧩'],['Obstacle Avoid','🧭'],['Human','🚶'],['Blind','🦯'],['Gripper','🦾'],['Wireless','🔋'],['Energy','⚡'],['Cattle','🐄'],['Face','🙂'],['Pakshi','🚁']].find(([k]) => t.includes(k))?.[1] || '🤖';
const short = t => { const s = t.split(/(?<=\.)\s/)[0]; return s.length > 120 ? s.slice(0, s.lastIndexOf(' ', 115)) + '…' : s; };
function show(name) {
  const list = P.map((p, i) => ({p, i})).filter(x => FILTERS[name](x.p));
  const photo = list.filter(x => x.p.images.length).sort((a, b) => rank(a.p) - rank(b.p));
  $('#builds').innerHTML = photo.map(({p, i}) => item(`data-p="${i}"`, p.images[0], p.mcu, p.title, short(p.overview), name === 'All' && /WALL-E|LUNA|WU-RC/.test(p.title) ? 'wide' : '')).join('');
  const rest = list.filter(x => !x.p.images.length);
  $('#extra').innerHTML = rest.map(({p, i}) => `<button class="card item dash" data-p="${i}"><span class="txt"><strong>${emoji(p.title)} ${esc(p.title)}</strong><span>${esc(short(p.overview))}</span></span></button>`).join('');
  $('.more').hidden = !rest.length;
  $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === name));
}
$('#filters').innerHTML = Object.keys(FILTERS).map(f => `<button class="btn" data-f="${f}">${f}</button>`).join(''); show('All');

/* Leadership, wins, certificates, contact */
$('#shops').innerHTML = SITE.workshops.map((w, i) => item(`data-w="${i}"`, w.image, `${w.role}, ${w.when}`, w.title, w.impact)).join('');
const wins = SITE.achievements.filter(a => a.image).sort((a, b) => /^2nd/.test(a.title) - /^2nd/.test(b.title));
$('#wins').innerHTML = wins.map((a, i) => { const [place, ...rest] = a.title.split(' — ');
  return item(`data-a="${i}"`, a.image, `${/^2nd/.test(place) ? '🥈' : '🏆'} ${place}, ${a.date}`, rest.join(' ') || a.title, a.detail.split(/, \d/)[0], '', 'meta win'); }).join('');
$('#certs').innerHTML = SITE.certificates.map((c, i) => item(`data-c="${i}"`, c.image, c.date, c.title, c.issuer)).join('');
$('#links').innerHTML = link('fa-brands fa-whatsapp', SITE.phone, SITE.links.whatsapp) + link('fa-solid fa-envelope', SITE.email, 'mailto:' + SITE.email) + link('fa-brands fa-linkedin-in', 'LinkedIn', SITE.links.linkedin) + link('fa-brands fa-github', 'GitHub', SITE.links.github) + (SITE.resume ? resumeBtn() : '');

/* Gallery: filter by tag, then step through the filtered photos */
let shots = [];
function gallery(tag) {
  shots = SITE.gallery.filter(g => tag === 'All' || g.tag === tag);
  $('#photos').innerHTML = shots.map((g, i) => item(`data-g="${i}"`, g.image, g.event, g.caption, '', 'shot')).join('');
  $$('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tag));
}
$('#gfilters').innerHTML = ['All', ...new Set(SITE.gallery.map(g => g.tag))].map(t => `<button class="btn" data-t="${t}">${t}</button>`).join(''); gallery('All');
let at = 0;
function photo(i) {
  at = (i + shots.length) % shots.length; const g = shots[at];
  $('#body').innerHTML = `<h3>${esc(g.caption)}</h3><div class="shots"><img src="${g.image}" alt="${esc(g.caption)}"></div><p>${esc(g.event)}</p><button class="btn" data-step="-1">Previous</button> <button class="btn" data-step="1">Next</button>`;
  if (!$('#dlg').open) $('#dlg').showModal();
}
$('#dlg').addEventListener('keydown', e => { if ($('[data-step]') && /^Arrow(Left|Right)$/.test(e.key)) photo(at + (e.key === 'ArrowLeft' ? -1 : 1)); });

/* One dialog for every card */
function open(title, images, html, url, label) {
  $('#body').innerHTML = `<h2>${esc(title)}</h2><div class="shots">${images.map(s => `<img src="${s}" alt="${esc(title)}">`).join('')}</div>${html}${url ? link('', label, url) : ''}`;
  $('#dlg').showModal(); $('#dlg').scrollTop = 0;
}
document.addEventListener('click', e => {
  if (e.target.id === 'dlg') return e.target.close();
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.f) show(d.f);
  if (d.t) gallery(d.t);
  if (d.g) photo(+d.g);
  if (d.step) photo(at + +d.step);
  if (d.why) b.parentElement.querySelector('.why').textContent = d.why;
  if (d.p) { const p = P[d.p]; open(p.title, p.images, `<p>${esc(p.overview)}</p><h3>Problem</h3><p>${esc(p.problem)}</p><h3>Key components</h3>${ul(p.components)}<h3>Working principle</h3>${ul(p.working)}<p>${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</p>`, p.github, 'View on GitHub'); }
  if (d.w) { const w = SITE.workshops[d.w]; open(w.title, [w.image], `<p>${esc(w.role)}, ${esc(w.when)}</p><p>${esc(w.impact)}</p>`); }
  if (d.a) { const a = wins[d.a]; open(a.title, [a.image], `<p>${esc(a.detail)}</p>`); }
  if (d.c) { const c = SITE.certificates[d.c]; open(c.title, [c.image], `<p>${esc(c.issuer)}, ${esc(c.date)}</p><p>${esc(c.note)}</p>`, c.url, 'Verify certificate'); }
});

/* Robot face follows the pointer (chat is in fx.js) */
const eyes = $('.eyes');
const look = e => { const r = $('#bot').getBoundingClientRect(), x = e.clientX - r.x - r.width/2, y = e.clientY - r.y - r.height/2, h = Math.hypot(x, y) || 1; eyes.style.translate = `${x/h*7}px ${y/h*5}px`; };
addEventListener('pointermove', look); addEventListener('pointerdown', look);

/* Active nav pill and counting stats */
const spy = () => { let id = 'home'; $$('main>section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) id = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) id = 'contact';
  $$('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + id)); };
addEventListener('scroll', spy, {passive: true}); spy();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); const t0 = performance.now();
  const step = t => { const k = Math.max(0, Math.min((t - t0) / 1200, 1)); $$('[data-n]').forEach(el => el.textContent = Math.round(el.dataset.n * k) + el.dataset.s); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }).observe($('#stats'));

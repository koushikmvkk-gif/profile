/* Chatbot, reactive background and pop-up motion. Reads SITE from data.js. */
(() => {
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm = s => String(s).toLowerCase().replace(/wall[\s-]?e\b/g,'walle').replace(/e[\s-]farm/g,'efarm').replace(/c\+\+/g,'cpp').replace(/[^a-z0-9]+/g,' ').trim();
const has = (q, re) => re.test(q);
const STOP = new Set('a an the is are was of to in on for and or with using based what which how does do did can tell me about your his he you koushik project projects robot robotic robots system car arm it this that show i my any have has built build made use used'.split(' '));
const words = s => norm(s).split(' ').filter(w => w.length > 1 && !STOP.has(w));
const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const open = i => `<button class="tag" data-p="${i}">Open ${esc(P[i].title)}</button>`;
let last = null;

function findProject(q) {
  const w = words(q); let best = null, top = 0;
  P.forEach((p, i) => { const t = words(p.title); const n = t.filter(x => w.includes(x)).length;
    const score = n ? n + n / t.length : 0; if (score > top) { top = score; best = i; } });
  return best;
}
function answer(raw) {
  const q = norm(raw), L = SITE.links;
  if (has(q, /^(hi|hii+|hello|hey|yo|namaste|good (morning|evening|afternoon))\b/)) return 'Hi! I’m Koushik’s friend. Ask me about his projects, skills, education, awards, certificates or how to reach him.';
  if (has(q, /\b(thanks|thank you)\b/)) return 'You’re welcome!';
  if (has(q, /\b(contact|email|mail|phone|number|whatsapp|reach|linkedin|github|hire|hiring|internship|job|opportunit\w*|collab\w*|available|resume|cv)\b/))
    return `<a href="${SITE.resume}" download="Koushik_M_Resume.pdf">Download his resume (PDF)</a><br>Koushik is open to internships and robotics / embedded collaborations.<br>Email: <a href="mailto:${SITE.email}">${SITE.email}</a><br>Phone: ${esc(SITE.phone)}<br><a href="${L.linkedin}" target="_blank" rel="noopener">LinkedIn</a> · <a href="${L.github}" target="_blank" rel="noopener">GitHub</a> · <a href="${L.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`;
  let i = findProject(q);
  const follow = has(q, /\b(components?|parts|hardware|work|works|working|problem|why|code|link|it)\b/);
  if (i === null && follow && last !== null) i = last;
  if (i !== null) { const p = P[last = i];
    if (has(q, /\b(components?|parts|hardware)\b/)) return `<b>${esc(p.title)}</b> uses:${list(p.components)}${open(i)}`;
    if (has(q, /\bwork(s|ing)?\b/)) return `How <b>${esc(p.title)}</b> works:${list(p.working)}${open(i)}`;
    if (has(q, /\b(problem|why)\b/)) return `${esc(p.problem)}<br>${open(i)}`;
    return `<b>${esc(p.title)}</b><br>${esc(p.overview)}<br>${open(i)}<br><small>You can ask: components? how does it work? what problem?</small>`; }
  const skill = Object.values(SITE.skills).flat().find(([n]) => ` ${q} `.includes(` ${norm(n)} `));
  if (skill) { const uses = P.map((p, i) => i).filter(i => ` ${norm([P[i].mcu, ...P[i].tags, ...P[i].components].join(' '))} `.includes(` ${norm(skill[0])} `)).slice(0, 4);
    return `<b>${esc(skill[0])}</b>: ${esc(skill[1])}.${uses.length ? '<br>Seen in:<br>' + uses.map(open).join('') : ''}`; }
  if (has(q, /\b(president|puc?|charans|excellence)\b/)) return esc(SITE.achievements.find(a => /Excellence/.test(a.title)).detail.replace('where I also','where Koushik also'));
  if (has(q, /\b(cgpa|gpa|marks|college|education|study\w*|degree|graduat\w*|university|branch)\b/)) { const e = SITE.education; return `${esc(e.degree)} at ${esc(e.college)}, graduating ${e.year}, with a CGPA of ${e.cgpa}.`; }
  if (has(q, /\b(certificat\w*|course\w*|nptel)\b/)) return 'Certificates:' + list(SITE.certificates.map(c => `${c.title} (${c.issuer})`));
  if (has(q, /\b(award\w*|win\w*|won|achievement\w*|prize\w*|competition\w*)\b/)) return 'Awards and achievements:' + list(SITE.achievements.map(a => a.title));
  if (has(q, /\b(workshop\w*|leader\w*|lead|teach\w*|mentor\w*|event\w*|club)\b/)) return 'Leading and teaching:' + list(SITE.workshops.map(w => `${w.title}: ${w.role}, ${w.when}`));
  if (has(q, /\b(skills?|stack|tools?|languages?|programming|technolog\w*|know)\b/)) return Object.entries(SITE.skills).map(([c, s]) => `<b>${esc(c)}</b>: ${esc(s.map(x => x[0]).join(', '))}`).join('<br>');
  if (has(q, /\b(where|location|based|city)\b/)) return `Koushik is based in ${esc(SITE.location)}.`;
  if (has(q, /\b(who|about|introduce|yourself|koushik)\b/)) return 'My friend Koushik is a final-year Mechatronics Engineering student at The Oxford College of Engineering, Bengaluru. He learns by building, and has completed more than 25 projects in robotics, IoT and Edge AI.';
  const w = words(q), hits = P.map((p, i) => [i, (' ' + norm(JSON.stringify(p)) + ' ')]).filter(([, t]) => w.some(x => x.length > 2 && t.includes(` ${x} `))).slice(0, 5);
  if (hits.length) return 'These projects mention that:<br>' + hits.map(([i]) => open(i)).join('');
  if (has(q, /\b(projects?|built|builds?|best|flagship)\b/)) return `My friend’s flagship builds are WALL-E, LUNA, Drain-Gard, E-FARM, BUJA, FireSpark and Pakshi.<br><small>Name any one and I’ll explain it.</small>`;
  return `I can only answer from this portfolio, and I couldn’t find that. Try a project name or “skills”, or email <a href="mailto:${SITE.email}">${SITE.email}</a>.`;
}

/* Chat window, opened by the robot face */
const chat = document.createElement('div'); chat.id = 'chat'; chat.hidden = true;
chat.setAttribute('role', 'dialog'); chat.setAttribute('aria-label', 'Chat about Koushik');
chat.innerHTML = `<header><b>Ask Koushik’s friend</b><button type="button" id="cx" aria-label="Close chat">✕</button></header><div id="log" aria-live="polite"></div>
<div id="quick">${['Who is Koushik?','Tell me about WALL-E','Skills','Awards','Contact'].map(t => `<button type="button" class="tag" data-q="${t}">${t}</button>`).join('')}</div>
<form id="ask"><input id="q" autocomplete="off" placeholder="Ask a question…" aria-label="Your question"><button class="btn main">Send</button></form>`;
document.body.append(chat);
const bot = $('#bot'), log = $('#log');
bot.setAttribute('aria-label', 'Chat with Koushik’s robot friend'); bot.querySelector('.tip').textContent = 'Ask me anything!';
const say = (html, who) => { const m = document.createElement('div'); m.className = 'msg ' + who; m.innerHTML = html; log.append(m); log.scrollTop = who === 'me' ? log.scrollHeight : m.offsetTop - log.offsetTop - 8; };
/* Voice: tap the mic to ask aloud; replies then come as text and speech */
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition, tts = 'speechSynthesis' in window;
let talking = false, rec = null;
const hushChat = () => tts && speechSynthesis.cancel();
function speak(html) {
  if (!talking || !tts) return; hushChat();
  const d = document.createElement('div'); d.innerHTML = html.replace(/<br>|<\/li>|<\/b>:/g, '. ');
  d.querySelectorAll('button, small').forEach(x => x.remove());
  const u = new SpeechSynthesisUtterance(d.textContent.replace(/(\.\s*){2,}/g, '. ')); u.lang = 'en-IN'; speechSynthesis.speak(u);
}
const send = t => { say(esc(t), 'me'); setTimeout(() => { const a = answer(t); say(a, 'bot'); if (!chat.hidden) speak(a); }, 300); };
say('Hi, I’m Koushik’s robot friend. Let me tell you about him. What would you like to know?', 'bot');
const mic = document.createElement('button'); mic.type = 'button'; mic.id = 'mic'; mic.innerHTML = '<i class="fa-solid fa-microphone"></i>'; mic.setAttribute('aria-label', 'Ask by voice');
const mute = document.createElement('button'); mute.type = 'button'; mute.id = 'mute'; mute.hidden = true; mute.textContent = 'Mute voice';
$('#ask').prepend(mic); $('#cx').before(mute);
mute.onclick = () => { talking = false; mute.hidden = true; hushChat(); };
mic.onclick = () => {
  if (rec) return rec.stop();
  talking = tts; mute.hidden = !tts; hushChat();
  if (!Rec) { const a = 'Voice input isn’t supported in this browser. Type your question and I’ll read the answer aloud.'; say(a, 'bot'); return speak(a); }
  rec = new Rec(); rec.lang = 'en-IN';
  rec.onresult = e => send(e.results[0][0].transcript);
  rec.onerror = e => say(/not-allowed|service/.test(e.error) ? 'I can’t use the microphone here. Allow mic access, or type your question.' : 'I didn’t catch that. Tap the mic and try again.', 'bot');
  rec.onend = () => { rec = null; mic.classList.remove('on'); $('#q').placeholder = 'Ask a question…'; };
  try { rec.start(); mic.classList.add('on'); $('#q').placeholder = 'Listening…'; } catch { rec = null; }
};
const toggle = on => { if (!on) { hushChat(); rec?.abort(); } chat.hidden = !on; bot.setAttribute('aria-expanded', on); if (on && matchMedia('(pointer:fine)').matches) $('#q').focus(); };
bot.onclick = () => toggle(chat.hidden);
$('#cx').onclick = () => { toggle(false); bot.focus(); };
chat.addEventListener('keydown', e => e.key === 'Escape' && toggle(false));
$('#ask').onsubmit = e => { e.preventDefault(); const t = $('#q').value.trim(); if (t) send(t); $('#q').value = ''; };
chat.addEventListener('click', e => e.target.dataset.q && send(e.target.dataset.q));

/* Robotic background: circuit nodes wired to the pointer, turning gears, tap pulses */
const c = document.createElement('canvas'); c.id = 'bg'; c.setAttribute('aria-hidden', 'true'); document.body.prepend(c);
const g = c.getContext('2d'); let W, H, nodes, pulses = [], m = {x:-999, y:-999}, spin = 0;
const size = () => { const d = Math.min(devicePixelRatio, 2); W = innerWidth; H = innerHeight; c.width = W*d; c.height = H*d; g.setTransform(d,0,0,d,0,0);
  nodes = Array.from({length: Math.min(90, W*H/16000 | 0)}, () => ({x:Math.random()*W, y:Math.random()*H, vx:Math.random()*.4-.2, vy:Math.random()*.4-.2})); draw(); };
const trace = (a, b, col) => { g.strokeStyle = col; g.beginPath(); g.moveTo(a.x, a.y); const dx = b.x-a.x, dy = b.y-a.y, d = Math.min(Math.abs(dx), Math.abs(dy));
  g.lineTo(a.x + Math.sign(dx)*d, a.y + Math.sign(dy)*d); g.lineTo(b.x, b.y); g.stroke(); };
const gear = (x, y, r, a) => { g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = '#00e5ff26'; g.lineWidth = 3; g.beginPath();
  for (let i = 0; i < 48; i++) { const t = i/48*Math.PI*2, R = i%4 < 2 ? r : r*.85; g.lineTo(Math.cos(t)*R, Math.sin(t)*R); }
  g.closePath(); g.moveTo(r*.35, 0); g.arc(0, 0, r*.35, 0, 7); g.stroke(); g.restore(); };
function draw() {
  g.clearRect(0, 0, W, H); g.lineWidth = 1;
  spin += .003 + (m.x > 0 ? m.x/W*.006 : 0); gear(W-40, 90, 110, spin); gear(30, H-60, 80, -spin*1.4);
  nodes.forEach((n, i) => { n.x = (n.x+n.vx+W)%W; n.y = (n.y+n.vy+H)%H;
    for (const o of nodes.slice(i+1)) if (Math.hypot(n.x-o.x, n.y-o.y) < 90) trace(n, o, '#00e5ff1c');
    const d = Math.hypot(n.x-m.x, n.y-m.y); if (d < 180) trace(n, m, `rgba(255,179,0,${(1-d/180)*.6})`);
    g.fillStyle = d < 180 ? '#FFB300' : '#00e5ff66'; g.fillRect(n.x-2, n.y-2, 4, 4); });
  pulses = pulses.filter(p => p.r < 220);
  pulses.forEach(p => { p.r += 5; g.strokeStyle = `rgba(0,229,255,${1-p.r/220})`; g.lineWidth = 2; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.stroke();
    nodes.forEach(n => { const dx = n.x-p.x, dy = n.y-p.y, d = Math.hypot(dx, dy) || 1; if (Math.abs(d-p.r) < 8) { n.x += dx/d*5; n.y += dy/d*5; } }); });
}
addEventListener('resize', size); size();
if (!still) {
  const at = e => { m = {x:e.clientX, y:e.clientY}; };
  addEventListener('pointermove', at, {passive:true});
  addEventListener('pointerdown', e => { at(e); pulses.push({x:e.clientX, y:e.clientY, r:0}); }, {passive:true});
  addEventListener('touchmove', e => at(e.touches[0]), {passive:true});
  addEventListener('touchend', () => m = {x:-999, y:-999}, {passive:true});
  (function loop() { draw(); requestAnimationFrame(loop); })();
}

/* Pop-ups: every block springs in as it scrolls into view */
if (!still && 'IntersectionObserver' in window) {
  const SEL = '#intro>*, .frame, .chip, main h2, main h3, .sub, .card, .panel, .tag, .filters .btn, #links .btn';
  const pop = (el, delay = 0) => el.animate([{opacity:0, scale:.7, translate:'0 36px'}, {opacity:1, scale:1.04, translate:'0 -4px', offset:.7}, {opacity:1, scale:1, translate:'0 0'}], {duration:600, delay, easing:'ease-out', fill:'backwards'});
  const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, k) => { io.unobserve(e.target); e.target.classList.remove('wait'); pop(e.target, Math.min(k*60, 600)); }), {threshold:.05});
  const watch = root => root.querySelectorAll(SEL).forEach(el => { if (el.closest('#chat,dialog')) return; el.classList.add('wait'); io.observe(el); });
  watch(document);
  ['#builds','#extra','#photos'].forEach(s => new MutationObserver(() => watch($(s))).observe($(s), {childList:true}));
  new MutationObserver(() => $('#dlg').open && pop($('#dlg'))).observe($('#dlg'), {attributes:true, attributeFilter:['open']});
  /* cards tilt toward the cursor */
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const el = e.target.closest?.('.item,.stats .card');
    $$('.tilt').forEach(x => { if (x !== el) { x.classList.remove('tilt'); x.style.transform = ''; } });
    if (!el) return; const r = el.getBoundingClientRect(); el.classList.add('tilt');
    el.style.transform = `perspective(700px) rotateY(${((e.clientX-r.x)/r.width-.5)*7}deg) rotateX(${(.5-(e.clientY-r.y)/r.height)*7}deg)`; });
}

/* Stats and hero chips are tappable */
const go = id => $(id).scrollIntoView();
$$('.stats .card').forEach((el, i) => { el.style.cursor = 'pointer'; el.tabIndex = 0; el.onclick = () => go(['#projects','#leadership','#awards','#certificates'][i]); el.onkeydown = e => e.key === 'Enter' && el.click(); });
$$('.chip').forEach(el => { el.style.cursor = 'pointer'; el.tabIndex = 0; el.onclick = () => { toggle(true); send(el.textContent.replace(/^\S+\s/, '')); }; el.onkeydown = e => e.key === 'Enter' && el.click(); });
window.askBot = answer;
})();

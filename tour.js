/* Guided tour: the robot moves to each item, highlights it and talks about it. */
(() => {
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bot = $('#bot'), voiceOK = 'speechSynthesis' in window;
const first = t => String(t).split(/(?<=\.)\s/)[0];
let pin = null, drag = null, dragged = false;
let steps = [], i = 0, on = false, paused = false, voice = false, timer, run = 0;

const bubble = document.createElement('div'); bubble.id = 'guide'; bubble.hidden = true;
bubble.innerHTML = `<p id="gtext" aria-live="polite"></p><small id="gnum"></small><div>
<button type="button" data-tour="back">Back</button><button type="button" data-tour="pause">Pause</button><button type="button" data-tour="next">Next</button>
${voiceOK ? '<button type="button" data-tour="voice">Voice on</button>' : ''}<button type="button" data-tour="end">End tour</button></div>`;
const startBtn = document.createElement('button'); startBtn.type = 'button'; startBtn.id = 'gstart'; startBtn.className = 'btn main'; startBtn.textContent = 'Start guided tour';
document.body.append(bubble); $('#intro .btns').prepend(startBtn);

function build() {
  if (typeof show === 'function') { show('All'); gallery('All'); }
  const s = [], add = (sel, text) => { const el = $(sel); if (el) s.push([el, text]); };
  const each = (sel, fn) => $$(sel).forEach(el => { const t = fn(el); if (t) s.push([el, t]); });
  add('#intro', 'Hi there! I’m Koushik’s robot friend. Let me introduce him to you. Come with me!');
  add('#stats', 'Here’s my friend at a glance: more than 25 projects, events, competition wins and course certifications.');
  add('#bio', 'My friend Koushik is a final-year Mechatronics Engineering student at The Oxford College of Engineering, Bengaluru. He learns by building, and has completed more than 25 projects in robotics, IoT and Edge AI.');
  add('#edu', `He is studying ${SITE.education.degree}, graduating in ${SITE.education.year}, with a CGPA of 8.5 out of 10.`);
  each('#skills>.card', el => { const k = el.querySelector('h3').textContent; return `${k}: ${SITE.skills[k].slice(0, 4).map(x => x[0]).join(', ')} and more.`; });
  each('#builds>[data-p], #extra>[data-p]', el => { const p = P[el.dataset.p]; return `${p.title}. ${first(p.overview).slice(0, 170)}`; });
  each('#shops>[data-w]', el => { const w = SITE.workshops[el.dataset.w]; return `${w.title}. ${w.role}, ${w.when}.`; });
  each('#wins>[data-a]', el => wins[el.dataset.a].title.replace(' — ', ', ') + '.');
  each('#certs>[data-c]', el => { const c = SITE.certificates[el.dataset.c]; return `Certificate: ${c.title}, from ${c.issuer}.`; });
  add('#gfilters', 'The gallery has photos of his builds, workshops and events. Tap any one to enlarge it.');
  add('#contact .panel', 'And that’s my friend Koushik! If you’d like to work with him, reach him by email, WhatsApp or LinkedIn. Tap me if you want to know more.');
  return s;
}
const moveBot = (x, y) => Object.assign(bot.style, {left:x+'px', top:y+'px', right:'auto', bottom:'auto', translate:'0 0'});
const fit = (x, y) => ({x: Math.max(4, Math.min(x, innerWidth - bot.offsetWidth - 4)), y: Math.max(4, Math.min(y, innerHeight - bot.offsetHeight - 4))});
/* bubble sits above or below a robot the visitor has parked */
function beside() {
  if (!on) return; const r = bot.getBoundingClientRect(), bw = bubble.offsetWidth, bh = bubble.offsetHeight;
  bubble.style.left = Math.max(8, Math.min(pin.x + r.width/2 - bw/2, innerWidth - bw - 8)) + 'px';
  bubble.style.top = Math.max(8, pin.y > innerHeight/2 ? pin.y - bh - 12 : pin.y + r.height + 12) + 'px';
}
const hush = () => { clearTimeout(timer); run++; if (voiceOK) speechSynthesis.cancel(); };
const unmark = () => $$('.spot').forEach(e => e.classList.remove('spot'));
function place() {
  if (!on) return; const el = steps[i][0], r = el.getBoundingClientRect(), w = bot.offsetWidth, h = bot.offsetHeight;
  const side = i % 2 ? r.left - w*.6 : r.right - w*.4;
  const x = Math.max(8, Math.min(side, innerWidth - w - 8)), y = Math.max(80, Math.min(r.top - h*.5, innerHeight - h - 220));
  if (pin) return beside();
  moveBot(x, y);
  const bw = bubble.offsetWidth, bh = bubble.offsetHeight;
  bubble.style.left = Math.max(8, Math.min(x + w/2 - bw/2, innerWidth - bw - 8)) + 'px';
  bubble.style.top = Math.min(y + h + 12, innerHeight - bh - 8) + 'px';
}
function talk() {
  hush(); if (paused) return; const me = run, text = steps[i][1];
  const next = () => { if (me !== run) return; timer = setTimeout(() => go(i + 1), 500); };
  if (voice) { const u = new SpeechSynthesisUtterance(text); u.lang = 'en-IN'; u.onend = next; u.onerror = next; speechSynthesis.speak(u); }
  else timer = setTimeout(next, 2000 + text.length * 45);
}
function go(n) {
  i = (n + steps.length) % steps.length; unmark(); const el = steps[i][0]; el.classList.add('spot');
  el.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: el.offsetHeight > innerHeight*.6 ? 'start' : 'center'});
  $('#gtext').textContent = steps[i][1]; $('#gnum').textContent = `${i+1} of ${steps.length}`;
  place(); talk();
}
const setPause = v => { paused = v; bubble.querySelector('[data-tour=pause]').textContent = v ? 'Resume' : 'Pause'; v ? hush() : go(i); };
function start() { steps = build(); on = true; paused = false; bubble.hidden = false; bot.classList.add('guiding');
  bubble.querySelector('[data-tour=pause]').textContent = 'Pause'; $('#chat').hidden = true; go(0); }
function end() { on = false; hush(); unmark(); bubble.hidden = true; bot.classList.remove('guiding'); if (!pin) bot.removeAttribute('style'); }

startBtn.onclick = start;
bubble.addEventListener('click', e => { const a = e.target.dataset.tour; if (!a) return;
  if (a === 'end') end(); else if (a === 'pause') setPause(!paused); else if (a === 'next') go(i+1); else if (a === 'back') go(i-1);
  else { voice = !voice; e.target.textContent = voice ? 'Voice off' : 'Voice on'; talk(); } });
/* the visitor takes over: pause rather than fight their scrolling */
const yieldTo = e => { if (on && !paused && !bubble.contains(e.target) && !bot.contains(e.target)) setPause(true); };
['wheel','touchstart','pointerdown','keydown'].forEach(t => addEventListener(t, yieldTo, {passive:true}));
addEventListener('scroll', place, {passive:true}); addEventListener('resize', place);
document.addEventListener('visibilitychange', () => document.hidden && on && setPause(true));
/* when not touring, the robot wanders along the bottom edge */
if (!calm) setInterval(() => { if (!pin && !drag && !on && $('#chat').hidden && !bot.matches(':hover,:focus-visible'))
  bot.style.translate = `${-Math.random()*Math.min(innerWidth*.6, 500)}px ${-Math.random()*40}px`; else if (!on && !pin) bot.style.translate = '0 0'; }, 2600);
if (!calm) setTimeout(() => { if (!on && scrollY < 50 && $('#chat').hidden && !$('#dlg').open) start(); }, 3000);
/* drag the robot anywhere; a short tap still opens the chat */
bot.addEventListener('pointerdown', e => { const r = bot.getBoundingClientRect(); dragged = false;
  drag = {sx:e.clientX, sy:e.clientY, dx:e.clientX - r.left, dy:e.clientY - r.top}; bot.setPointerCapture(e.pointerId); });
bot.addEventListener('pointermove', e => { if (!drag) return;
  if (!dragged && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;
  dragged = true; bot.classList.add('held'); pin = fit(e.clientX - drag.dx, e.clientY - drag.dy); moveBot(pin.x, pin.y); beside(); });
const drop = () => { drag = null; bot.classList.remove('held'); };
bot.addEventListener('pointerup', drop); bot.addEventListener('pointercancel', drop);
addEventListener('resize', () => { if (pin) { pin = fit(pin.x, pin.y); moveBot(pin.x, pin.y); beside(); } });
addEventListener('click', e => { if (!e.target.closest('#bot')) return;
  if (dragged) { dragged = false; e.stopImmediatePropagation(); return; } if (on) end(); }, true);
})();

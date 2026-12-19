/* app.js — renders everything from data.js. You normally don't need to edit this. */
const S = SITE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const G = {};      // lightbox groups
let LB = null;     // current lightbox state

// Placeholder SVG used whenever an image path is empty or the file is missing
const ph = (label, w = 800, h = 500) => "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}'><rect width='100%' height='100%' fill='#12202b'/>` +
  `<path d='M0 ${h / 2}H${w}M${w / 2} 0V${h}' stroke='#1f3a4d' stroke-dasharray='6 8'/>` +
  `<text x='50%' y='50%' fill='#5eead4' font-family='monospace' font-size='${Math.round(w / 28)}' text-anchor='middle'>${esc(label)}</text></svg>`);
const im = (src, label, w, h, extra = "") =>
  `<img loading="lazy" ${extra} src="${esc(src || ph(label, w, h))}" alt="${esc(label)}" data-ph="${esc(ph(label, w, h))}" onerror="this.onerror=null;this.src=this.dataset.ph">`;
const item = (src, cap, w, h) => ({ src: src || ph(cap, w, h), fb: ph(cap, w, h), cap });
const badges = a => (a || []).map(x => `<span class="badge">${esc(x)}</span>`).join("");

// ---------- NAV ----------
const nav = [["about", "About"], ["projects", "Projects"], ["achievements", "Awards"], ["certificates", "Certs"], ["gallery", "Gallery"], ["contact", "Contact"]];
$("#links").innerHTML = nav.map(([id, t]) => `<a href="#${id}">${t}</a>`).join("");
document.title = `${S.name} — Robotics & Embedded Systems Portfolio`;

// ---------- HERO ----------
const L = S.links;
const icons = [
  L.linkedin && `<a class="ic" href="${esc(L.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">in</a>`,
  L.github && `<a class="ic" href="${esc(L.github)}" target="_blank" rel="noopener" aria-label="GitHub">gh</a>`,
  L.whatsapp && `<a class="ic" href="${esc(L.whatsapp)}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:21px;height:21px"><path d="M20.2 11.7a8.2 8.2 0 0 1-12 7.2L4 20l1.1-4a8.2 8.2 0 1 1 15.1-4.3Z"/><path d="M9 8.1c.4 2.8 2.5 4.9 5.2 5.4l1.4-1.2 2.1 1.2-.3 1.8a1.4 1.4 0 0 1-1.6 1.1c-4.8-.7-8.5-4.4-9.1-9.1a1.4 1.4 0 0 1 1.1-1.6l1.8-.3 1.2 2.1L9 8.1Z"/></svg></a>`,
  S.email && `<a class="ic" href="mailto:${esc(S.email)}" aria-label="Email">@</a>`,
  ...(L.other || []).map(o => `<a class="ic" href="${esc(o.url)}" target="_blank" rel="noopener" title="${esc(o.label)}">${esc(o.label.slice(0, 2).toLowerCase())}</a>`)
].filter(Boolean).join("");
$("#hero").innerHTML = `<div class="wrap hero-grid">
  <div class="rv"><p class="kicker mono">// ${esc(S.location)}</p><h1>${esc(S.name)}</h1><p class="role">${esc(S.role)}</p>
  <p class="pitch">${esc(S.pitch)}</p>
  <div class="cta"><a class="btn pri" href="#projects">View Projects</a>${S.resume ? `<a class="btn" href="${esc(S.resume)}" download>Download Resume</a>` : ""}</div>
  <div class="icons">${icons}</div></div>
  <div class="frame rv">${im(S.photo, "profile.jpg", 600, 675)}</div></div>`;

// ---------- ABOUT ----------
const E = S.education;
$("#about").innerHTML = `<div class="wrap"><h2>About &amp; Stack</h2><div class="grid g2">
  <div class="card rv"><h4>Bio</h4><p style="margin:0">${esc(S.about)}</p>
  <h4 style="margin-top:18px">Education</h4><p style="margin:0"><b>${esc(E.degree)}</b><br><span class="muted">${esc(E.college)} · ${esc(E.year)} · CGPA ${esc(E.cgpa)}</span></p></div>
  <div class="card rv">${Object.entries(S.skills).map(([k, v]) => `<h4>${esc(k)}</h4><div style="margin-bottom:12px">${badges(v)}</div>`).join("")}</div></div></div>`;

// ---------- PROJECTS ----------
let pFilter = "All";
function drawProjects() {
  const cats = ["All", ...new Set(S.projects.map(p => p.category))];
  const list = S.projects.filter(p => pFilter === "All" || p.category === pFilter);
  $("#projects").innerHTML = `<div class="wrap"><h2>Featured Projects</h2>
  <div class="chips">${cats.map(c => `<button class="chip ${c === pFilter ? "on" : ""}" data-act="pf" data-v="${esc(c)}">${esc(c)}</button>`).join("")}</div>
  <div class="grid g3">${list.map(p => `<button class="card pcard rv" data-act="proj" data-id="${esc(p.id)}">
    ${im(p.images[0], p.title, 800, 500)}<div class="b"><span class="cat">${esc(p.category)}</span><h3 style="margin:4px 0">${esc(p.title)}</h3>
    <p class="muted" style="margin:0 0 8px;font-size:.9rem">${esc(p.summary)}</p>${badges(p.tags)}</div></button>`).join("")}</div></div>`;
  reveal();
}
let car = 0, curP = null;
function openProject(id) {
  curP = S.projects.find(p => p.id === id); car = 0;
  G.pj = (curP.images.length ? curP.images : [""]).map((s, i) => item(s, `${curP.title} ${i + 1}`, 800, 500));
  drawModal(); $("#pm").classList.add("on"); $("#pm").scrollTop = 0; sync();
}
function drawModal() {
  const p = curP, n = G.pj.length, it = G.pj[car];
  const sec = (t, b) => b ? `<div><h4>${t}</h4>${b}</div>` : "";
  $("#pm-body").innerHTML = `<div class="car"><img src="${esc(it.src)}" alt="${esc(it.cap)}" data-lb="pj" data-i="${car}" onerror="this.onerror=null;this.src='${esc(it.fb)}'">
    ${n > 1 ? `<button class="nv l" data-act="cprev" aria-label="Previous image">‹</button><button class="nv r" data-act="cnext" aria-label="Next image">›</button>` : ""}</div>
    <span class="cat">${esc(p.category)}</span><h2 style="margin:4px 0 6px">${esc(p.title)}</h2><p class="muted" style="margin:0">${esc(p.summary)}</p>
    <div class="dets two">${sec("Problem", `<p style="margin:0">${esc(p.problem)}</p>`)}${sec("My role", `<p style="margin:0">${esc(p.role)}</p>`)}</div>
    <div class="dets">${sec("System architecture", `<p style="margin:0">${esc(p.architecture)}</p>`)}${sec("Hardware stack", badges(p.hardware))}
    ${sec("Engineering challenges solved", `<ul>${(p.challenges || []).map(c => `<li>${esc(c)}</li>`).join("")}</ul>`)}${sec("Outcomes", badges(p.metrics))}</div>
    <div class="cta">${p.video ? `<a class="btn pri" href="${esc(p.video)}" target="_blank" rel="noopener">▶ Demo Video</a>` : ""}${p.github ? `<a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub Repo</a>` : ""}</div>`;
}

// ---------- ACHIEVEMENTS ----------
G.ach = S.achievements.filter(a => a.image).map(a => item(a.image, a.title, 800, 600));
let ai = 0;
$("#achievements").innerHTML = `<div class="wrap"><h2>Achievements &amp; Hackathons</h2><div class="tl">${S.achievements.map(a => {
  const k = a.image ? ai++ : -1;
  return `<div class="card rv ach"><div><span class="date">${esc(a.date)} · ${esc(a.type)}</span><h3 style="margin:4px 0">${esc(a.title)}</h3><p class="muted" style="margin:0">${esc(a.detail)}</p></div>${a.image ? `<div class="athumb">${im(a.image, a.title, 800, 600, `data-lb="ach" data-i="${k}"`)}</div>` : ""}</div>`;
}).join("")}</div></div>`;

// ---------- CERTIFICATES ----------
G.certs = S.certificates.map(c => item(c.image, c.title, 800, 600));
$("#certificates").innerHTML = `<div class="wrap"><h2>Certificates</h2><div class="grid g3">${S.certificates.map((c, i) =>
  `<div class="card cert rv">${im(c.image, c.title, 800, 600, `data-lb="certs" data-i="${i}"`)}<h3>${esc(c.title)}</h3>
  <p class="muted" style="margin:0 0 8px;font-size:.88rem">${esc(c.issuer)} · ${esc(c.date)}</p>${c.note ? `<p class="muted" style="margin:0 0 10px;font-size:.8rem">${esc(c.note)}</p>` : ""}
  ${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">Verify / View Credential →</a>` : (c.image ? "" : `<span class="muted" style="font-size:.85rem">Credential link not added</span>`)}</div>`).join("")}</div></div>`;

// ---------- GALLERY ----------
let gFilter = "All";
const gSizes = [[800, 600], [800, 1000], [800, 700], [800, 900]];
function drawGallery() {
  const tags = ["All", ...new Set(S.gallery.map(g => g.tag).filter(Boolean))];
  const list = S.gallery.filter(g => gFilter === "All" || g.tag === gFilter);
  G.gal = list.map((g, i) => item(g.image, g.caption, ...gSizes[i % 4]));
  $("#gallery").innerHTML = `<div class="wrap"><h2>Workshop &amp; Build Gallery</h2>
  <div class="chips">${tags.map(t => `<button class="chip ${t === gFilter ? "on" : ""}" data-act="gf" data-v="${esc(t)}">${esc(t)}</button>`).join("")}</div>
  <div class="masonry">${list.map((g, i) => `<figure class="rv">${im(g.image, g.caption, ...gSizes[i % 4], `data-lb="gal" data-i="${i}"`)}
  <figcaption>${esc(g.caption)}<small>${esc(g.event)}</small></figcaption></figure>`).join("")}</div></div>`;
  reveal();
}

// ---------- CONTACT / FOOTER ----------
$("#contact").innerHTML = `<div class="wrap"><h2>Contact</h2><div class="card rv" style="text-align:center;padding:32px 20px">
  <p class="muted" style="margin-top:0">Open to internships, projects and robotics / embedded roles.</p>
  <p class="mono" style="margin:0 0 14px"><a href="mailto:${esc(S.email)}">${esc(S.email)}</a><br><a href="tel:${esc(S.phone.replace(/[^\d+]/g, ""))}">${esc(S.phone)}</a></p>
  <div class="cta" style="justify-content:center"><button class="btn pri" data-act="copy">Copy Email</button>
  ${L.linkedin ? `<a class="btn" href="${esc(L.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : ""}${L.github ? `<a class="btn" href="${esc(L.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}${L.whatsapp ? `<a class="btn" href="${esc(L.whatsapp)}" target="_blank" rel="noopener" aria-label="Chat with me on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;vertical-align:-4px;margin-right:6px"><path d="M20.2 11.7a8.2 8.2 0 0 1-12 7.2L4 20l1.1-4a8.2 8.2 0 1 1 15.1-4.3Z"/><path d="M9 8.1c.4 2.8 2.5 4.9 5.2 5.4l1.4-1.2 2.1 1.2-.3 1.8a1.4 1.4 0 0 1-1.6 1.1c-4.8-.7-8.5-4.4-9.1-9.1a1.4 1.4 0 0 1 1.1-1.6l1.8-.3 1.2 2.1L9 8.1Z"/></svg>WhatsApp</a>` : ""}</div>
  <p class="muted mono" style="margin:26px 0 6px;font-size:.78rem">ONLINE PROFILE</p><div class="big-url">${esc(S.url)}</div></div></div>`;
$("#foot").textContent = `© ${new Date().getFullYear()} ${S.name} · Built with HTML, CSS & JS`;

// ---------- INTERACTIONS ----------
function sync() { document.body.classList.toggle("lock", !!($("#pm.on") || $("#lb.on"))); }
function drawLB() { const it = LB.items[LB.i], im = $("#lb-img"); im.onerror = () => { im.onerror = null; im.src = it.fb }; im.src = it.src; im.alt = it.cap; $("#lb-cap").textContent = `${it.cap} (${LB.i + 1}/${LB.items.length})`; }
function step(d) { LB.i = (LB.i + d + LB.items.length) % LB.items.length; drawLB(); }
function closeLB() { $("#lb").classList.remove("on"); sync(); }
function closePM() { $("#pm").classList.remove("on"); sync(); }

document.addEventListener("click", e => {
  const l = e.target.closest("[data-lb]");
  if (l) { LB = { items: G[l.dataset.lb], i: +l.dataset.i }; drawLB(); $("#lb").classList.add("on"); sync(); return; }
  if (e.target.id === "pm") return closePM();
  const t = e.target.closest("[data-act]"); if (!t) return;
  const a = t.dataset.act;
  if (a === "pf") { pFilter = t.dataset.v; drawProjects(); }
  else if (a === "gf") { gFilter = t.dataset.v; drawGallery(); }
  else if (a === "proj") openProject(t.dataset.id);
  else if (a === "close") closePM();
  else if (a === "cprev" || a === "cnext") { car = (car + (a === "cnext" ? 1 : -1) + G.pj.length) % G.pj.length; drawModal(); }
  else if (a === "lbclose") closeLB();
  else if (a === "lbprev") step(-1);
  else if (a === "lbnext") step(1);
  else if (a === "copy") { navigator.clipboard?.writeText(S.email).then(() => { t.textContent = "Copied ✓"; setTimeout(() => t.textContent = "Copy Email", 1800); }).catch(() => { t.textContent = S.email; }); }
});
document.addEventListener("keydown", e => {
  if ($("#lb.on")) { if (e.key === "Escape") closeLB(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }
  else if (e.key === "Escape") closePM();
});
$("#lb").addEventListener("click", e => { if (e.target.id === "lb") closeLB(); });
$("#theme").onclick = () => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === "dark" ? "light" : "dark"; };

// Scroll reveal
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 }) : null;
function reveal() { $$(".rv:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in")); }
drawProjects(); drawGallery(); reveal();

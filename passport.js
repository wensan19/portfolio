document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter></svg>`);
const PAGE = document.body.dataset.page || "home";
const KEY = "passport-visited";
let visited = new Set();
try { visited = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) { /* storage unavailable */ }
if (PAGE !== "home") {
  visited.add(PAGE);
  try { localStorage.setItem(KEY, JSON.stringify([...visited])); } catch (e) { /* ignore */ }
}

function paint() {
  const done = STAMPS.filter((s) => visited.has(s.id)).length;
  $("#count").textContent = `${done} of ${STAMPS.length} visited`;
  $("#fill").style.width = (done / STAMPS.length) * 100 + "%";
  document.querySelectorAll("#stamps a").forEach((a) => {
    const on = visited.has(a.dataset.id), s = STAMPS.find((x) => x.id === a.dataset.id);
    a.classList.toggle("visited", on);
    a.setAttribute("aria-label", `${s.label}, ${s.city.toLowerCase()}${on ? ", visited" : ""}`);
  });
}

if (PAGE === "home") {
  $("#hero-art").innerHTML = HERO;
  put("stamps", STAMPS.map((s) => `<li><a href="${s.id}.html" data-id="${s.id}">${stampSVG(s)}<span class="tick" aria-hidden="true">✓</span><span class="name">${s.label}</span></a></li>`).join(""));
  paint();
  $("#stamps").addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    a.classList.add("stamping");
    setTimeout(() => { location.href = a.href; }, 420);
  });
  window.addEventListener("pageshow", () => { /* refresh ticks after using the back button */
    try { visited = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) { /* ignore */ }
    document.querySelectorAll(".stamping").forEach((a) => a.classList.remove("stamping"));
    paint();
  });
} else {
  const i = STAMPS.findIndex((s) => s.id === PAGE), s = STAMPS[i];
  const name = (x) => x.city.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  $("#place").textContent = "Arrived in " + name(s);
  $("#arrive-stamp").innerHTML = stampSVG(s);
  $("#skyline").innerHTML = SKYLINES[PAGE];
  const prev = STAMPS[(i + STAMPS.length - 1) % STAMPS.length], next = STAMPS[(i + 1) % STAMPS.length];
  /* side arrows and arrow keys move between stops */
  document.body.insertAdjacentHTML("beforeend", `<a class="arrow prev" href="${prev.id}.html" aria-label="Previous stop: ${name(prev)}, ${prev.label}"><span aria-hidden="true">←</span><em aria-hidden="true">${name(prev)}</em></a><a class="arrow next" href="${next.id}.html" aria-label="Next stop: ${name(next)}, ${next.label}"><span aria-hidden="true">→</span><em aria-hidden="true">${name(next)}</em></a>`);
  document.addEventListener("keydown", (e) => {
    if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || document.querySelector("dialog[open]")) return;
    location.href = (e.key === "ArrowLeft" ? prev : next).id + ".html";
  });
  put("stops", `<a href="${prev.id}.html"><span>← Previous stop</span><b>${name(prev)} · ${prev.label}</b></a><a href="${next.id}.html"><span>Next stop →</span><b>${name(next)} · ${next.label}</b></a>`);
}

const media = (p) => p.img ? `<div class="shot${p.tall ? " tall" : ""}">${pic(p.img, p.name + " preview")}</div>` : cover(p.cover);
const chips = (list) => `<ul class="chips">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

const card = (p) => `<article class="opens">${media(p)}<div class="body"><p class="tag">${esc(p.tag)}</p><h4>${esc(p.name)}</h4><p class="sum">${esc(p.summary)}</p>${chips(p.stack.slice(0, 4))}
  <p class="links"><button type="button" class="more-link" data-project="${esc(p.name)}">View project<span class="sr"> ${esc(p.name)}</span></button>${p.links.filter((l) => !l[1].startsWith("assets/")).slice(0, 1).map(ext).join("")}</p></div></article>`;

/* One pop up for projects, photos and certificates. */
document.body.insertAdjacentHTML("beforeend", `<dialog id="detail" aria-labelledby="detail-h"></dialog>`);
const box = $("#detail");
let deck = null; /* slide set on screen: { base, total, at } */

function showSlide(n) {
  deck.at = (n + deck.total) % deck.total;
  $("#slide", box).src = `assets/slides/${deck.base}-${deck.at + 1}.webp`;
  $("#slide", box).alt = `Page ${deck.at + 1} of ${deck.total}`;
  $("#slide-no", box).textContent = `${deck.at + 1} / ${deck.total}`;
}

function openBox(head, tabs) {
  const bar = tabs.length > 1 ? `<div class="tabs" role="tablist">${tabs.map((t, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-tab="${i}">${t[0]}</button>`).join("")}</div>` : "";
  box.innerHTML = `<button type="button" class="close" aria-label="Close">×</button>${head}${bar}<div id="panel"></div>`;
  const show = (i) => {
    deck = null;
    const [, html, set] = tabs[i];
    $("#panel", box).innerHTML = html;
    if (set) { deck = { base: set[1], total: set[2], at: 0 }; showSlide(0); }
    box.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", Number(b.dataset.tab) === i));
  };
  box.onclick = (e) => {
    const t = e.target.closest("[data-tab]"), step = e.target.closest("[data-step]");
    if (e.target === box || e.target.closest(".close")) box.close();
    else if (t) show(Number(t.dataset.tab));
    else if (step) showSlide(deck.at + Number(step.dataset.step));
  };
  show(0);
  box.showModal();
  box.scrollTop = 0;
}
box.addEventListener("close", () => { box.innerHTML = ""; deck = null; document.documentElement.classList.remove("locked"); }); /* also stops any video */
box.addEventListener("keydown", (e) => {
  if (!deck || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
  e.preventDefault();
  showSlide(deck.at + (e.key === "ArrowRight" ? 1 : -1));
});
let touchX = null;
box.addEventListener("touchstart", (e) => { touchX = e.target.id === "slide" ? e.touches[0].clientX : null; }, { passive: true });
box.addEventListener("touchend", (e) => {
  if (touchX === null || !deck) return;
  const move = e.changedTouches[0].clientX - touchX;
  if (Math.abs(move) > 40) showSlide(deck.at + (move < 0 ? 1 : -1));
});

const youtubeId = (url) => (url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/) || [])[1];
const big = (name, alt) => `<figure class="big">${pic(name, alt)}</figure>`;

function openProject(p) {
  const about = `${p.img ? big(p.img, p.name + " preview") : ""}<p>${esc(p.summary)}</p>
    ${p.problem ? `<h4>Problem</h4><p>${esc(p.problem)}</p><h4>My role: ${esc(p.role)}</h4><ul>${p.did.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${(p.gallery || []).filter((g) => g !== p.img).map((g) => big(g, p.name)).join("")}${chips(p.stack)}${links(p.links)}`;
  const tabs = [["Overview", about]];
  (p.slides || []).forEach((set) => tabs.push([set[0], `<div class="viewer"><img id="slide" alt=""><div class="viewer-bar"><button type="button" data-step="-1" aria-label="Previous page">←</button><span id="slide-no" aria-live="polite"></span><button type="button" data-step="1" aria-label="Next page">→</button></div></div><p class="links">${ext(["Open the PDF", set[3]])}</p>`, set]));
  if (p.video) tabs.push(["Demo video", `<video controls playsinline preload="metadata" src="${p.video}"></video>`]);
  const yt = p.links.map((l) => youtubeId(l[1])).find(Boolean);
  if (yt) tabs.push(["Demo video", `<iframe src="https://www.youtube-nocookie.com/embed/${yt}" title="${esc(p.name)} video" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><p class="links">${ext(["Watch on YouTube", `https://www.youtube.com/watch?v=${yt}`])}</p>`]);
  openBox(`<p class="tag">${esc(p.tag)}</p><h3 id="detail-h">${esc(p.name)}</h3>`, tabs);
}
const openPhoto = (tag, title, img, text) => openBox(`<p class="tag">${esc(tag)}</p><h3 id="detail-h">${esc(title)}</h3>`, [["", `${img ? big(img, title) : ""}<p>${esc(text)}</p>`]]);

document.addEventListener("click", (e) => {
  const d = e.target.closest("[data-project]"), c = e.target.closest("[data-com]"), r = e.target.closest("[data-cert]");
  if (d) openProject([...SITE.featured, ...SITE.more].find((x) => x.name === d.dataset.project));
  else if (c) { const x = SITE.community[c.dataset.com]; openPhoto(x.when, x.title, x.img, x.text); }
  else if (r && !e.metaKey && !e.ctrlKey) { e.preventDefault(); const x = SITE.certificates[r.dataset.cert]; openPhoto("Certificate", x.title, x.img, x.text); }
  else return;
  document.documentElement.classList.add("locked");
});

if ($("#groups")) {
  const LIMIT = PAGE === "home" ? 3 : Infinity;
  const open = new Set();
  const all = [...SITE.featured, ...SITE.more];
  const draw = () => put("groups", GROUPS.map(([name, types]) => {
    const list = inGroup(all, types);
    const shown = open.has(name) ? list : list.slice(0, LIMIT);
    const toggle = list.length > LIMIT ? `<button type="button" class="show-all" data-group="${name}">${open.has(name) ? "Show fewer" : `Show all ${list.length} ${name.toLowerCase()} projects`}</button>` : "";
    return `<section id="${name.toLowerCase()}" class="group"><h3 class="sub">${name}</h3><div class="cards">${shown.map(card).join("")}</div>${toggle}</section>`;
  }).join(""));
  put("filters", GROUPS.map(([name]) => `<a href="#${name.toLowerCase()}">${name}</a>`).join(""));
  draw();

  $("#groups").addEventListener("click", (e) => {
    const t = e.target.closest("[data-group]");
    if (t) { open.has(t.dataset.group) ? open.delete(t.dataset.group) : open.add(t.dataset.group); draw(); }
  });
}

put("exp", SITE.experience.map((x) => `<li><p class="when">${x.when}</p><h3>${x.role}</h3><p class="tag">${x.org}</p><ul>${x.points.map((p) => `<li>${p}</li>`).join("")}</ul></li>`).join(""));
put("edu", SITE.education.map((x) => `<li><p class="when">${x.when}</p><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join(""));
put("skills", SITE.skills.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(""));
put("ach", SITE.achievements.map((a) => `<article class="opens">${media({ ...a, name: a.title })}<div><p class="when">${a.when}</p><h3>${a.title}</h3><p>${a.text}</p><p class="links"><button type="button" class="more-link" data-project="${esc(a.project)}">View project</button></p></div></article>`).join(""));
const cert = (c, i) => `<a href="assets/img/${c.img}.webp" data-cert="${i}">${pic(c.img, c.title + " certificate")}<span>${esc(c.title)}</span></a>`;
const dcLink = ([title, id]) => `<li><a href="https://www.datacamp.com/statement-of-accomplishment/course/${id}" target="_blank" rel="noopener">${esc(title)}</a></li>`;
put("datacamp", SITE.datacamp.map((g) => `<div><h4>${esc(g.group)}</h4><ul>${g.items.map(dcLink).join("")}</ul></div>`).join(""));
put("certs", SITE.certificates.map(cert).join(""));
if ($("#dc-count")) $("#dc-count").textContent = SITE.datacamp.reduce((n, g) => n + g.items.length, 0) + " courses";
put("com", SITE.community.map((c, i) => `<article class="opens">${c.img ? `<div class="shot ${c.fit || ""}">${pic(c.img, c.title)}</div>` : ""}<div><p class="when">${c.when}</p><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p><p class="links"><button type="button" class="more-link" data-com="${i}">View<span class="sr"> ${esc(c.title)}</span></button></p></div></article>`).join(""));
put("about-text", SITE.about.map((p) => `<p>${esc(p)}</p>`).join(""));
put("interests", SITE.interests.map(([n, i]) => `<li>${pic(i, n)}<span>${n}</span></li>`).join(""));

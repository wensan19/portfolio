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
  document.body.insertAdjacentHTML("beforeend", `<a class="arrow prev" href="${prev.id}.html" aria-label="Previous page: ${prev.label}"><span aria-hidden="true">←</span><em aria-hidden="true">${prev.label}</em></a><a class="arrow next" href="${next.id}.html" aria-label="Next page: ${next.label}"><span aria-hidden="true">→</span><em aria-hidden="true">${next.label}</em></a>`);
  document.addEventListener("keydown", (e) => {
    if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || document.querySelector("dialog[open]")) return;
    location.href = (e.key === "ArrowLeft" ? prev : next).id + ".html";
  });
  put("stops", `<a href="${prev.id}.html"><span>← Previous</span><b>${prev.label}</b></a><a href="${next.id}.html"><span>Next →</span><b>${next.label}</b></a>`);
}

const media = (p) => p.img ? `<div class="shot${p.tall ? " tall" : ""}${p.wide ? " wide" : ""}">${pic(p.img, p.name + " preview")}</div>` : cover(p.cover);
const chips = (list) => `<ul class="chips">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

const card = (p) => `<article class="opens${p.inc ? " inc" : ""}">${media(p)}<div class="body"><p class="tag">${esc(p.tag)}</p><h4>${esc(p.name)}</h4><p class="sum">${esc(p.summary)}</p>${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}${chips(p.stack.slice(0, 4))}
  <p class="links"><button type="button" class="more-link" data-project="${esc(p.name)}">View project<span class="sr"> ${esc(p.name)}</span></button>${p.links.filter((l) => !l[1].startsWith("assets/")).slice(0, 1).map(ext).join("")}</p></div></article>`;

/* One pop up for projects, photos and certificates. */
document.body.insertAdjacentHTML("beforeend", `<dialog id="detail" aria-labelledby="detail-h"></dialog>`);
const box = $("#detail");
function showSlide(viewer, n) {
  const total = Number(viewer.dataset.total), at = (n + total) % total, img = $("img", viewer);
  viewer.dataset.at = at;
  img.src = `assets/slides/${viewer.dataset.base}-${at + 1}.webp`;
  img.alt = `Page ${at + 1} of ${total}`;
  $(".slide-no", viewer).textContent = `${at + 1} / ${total}`;
}
const move = (viewer, by) => showSlide(viewer, Number(viewer.dataset.at) + by);
const slides = ([title, base, total, pdf]) => `<div class="viewer" tabindex="0" role="group" aria-label="${esc(title)}" data-base="${base}" data-total="${total}" data-at="0">
  <img src="assets/slides/${base}-1.webp" alt="Page 1 of ${total}" loading="lazy"><div class="viewer-bar"><button type="button" data-step="-1" aria-label="Previous page">←</button><span class="slide-no" aria-live="polite">1 / ${total}</span><button type="button" data-step="1" aria-label="Next page">→</button></div></div><p class="links">${ext(["Open the PDF", pdf])}</p>`;

/* Everything about one item, stacked so it can be read by scrolling down. */
function openBox(head, sections) {
  box.innerHTML = `<button type="button" class="close" aria-label="Close">×</button>${head}` +
    sections.map(([title, html]) => `<section class="part">${title ? `<h4 class="part-h">${esc(title)}</h4>` : ""}${html}</section>`).join("");
  box.showModal();
  box.scrollTop = 0;
}
box.addEventListener("click", (e) => {
  const step = e.target.closest("[data-step]");
  if (e.target === box || e.target.closest(".close")) box.close();
  else if (step) move(step.closest(".viewer"), Number(step.dataset.step));
});
box.addEventListener("close", () => { box.innerHTML = ""; document.documentElement.classList.remove("locked"); }); /* also stops any video */
box.addEventListener("keydown", (e) => {
  const viewer = e.target.closest(".viewer");
  if (!viewer || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
  e.preventDefault();
  move(viewer, e.key === "ArrowRight" ? 1 : -1);
});
let touchX = null;
box.addEventListener("touchstart", (e) => { touchX = e.target.closest(".viewer img") ? e.touches[0].clientX : null; }, { passive: true });
box.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) move(e.target.closest(".viewer"), dx < 0 ? 1 : -1);
});

const youtubeId = (url) => (url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/) || [])[1];
const big = (name, alt) => `<figure class="big">${pic(name, alt)}</figure>`;

function openProject(p) {
  const outside = p.links.filter((l) => !l[1].startsWith("assets/") && !youtubeId(l[1]));
  const about = `${p.img ? big(p.img, p.name + " preview") : ""}<p>${esc(p.summary)}</p>${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
    ${p.problem ? `<h4>Problem</h4><p>${esc(p.problem)}</p><h4>My role: ${esc(p.role)}</h4><ul>${p.did.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${(p.gallery || []).filter((g) => g !== p.img).map((g) => big(g, p.name)).join("")}${chips(p.stack)}${links([...outside, ...p.links.filter((l) => l[1].endsWith(".ipynb"))].filter((l, i, all) => all.indexOf(l) === i))}`;
  const parts = [["", about]];
  (p.slides || []).forEach((set) => parts.push([set[0], slides(set)]));
  if (p.video) parts.push(["Demo video", `<video controls playsinline preload="metadata" src="${p.video}#t=1"></video>`]);
  const yt = p.links.map((l) => youtubeId(l[1])).find(Boolean);
  if (yt) parts.push(["Video", `<iframe src="https://www.youtube-nocookie.com/embed/${yt}" title="${esc(p.name)} video" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><p class="links">${ext(["Watch on YouTube", `https://www.youtube.com/watch?v=${yt}`])}</p>`]);
  openBox(`<p class="tag">${esc(p.tag)}</p><h3 id="detail-h">${esc(p.name)}</h3>`, parts);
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
const dcItem = ([title]) => `<li>${esc(title)}</li>`;
put("datacamp", SITE.datacamp.map((g) => `<div><h4>${esc(g.group)}</h4><ul>${g.items.map(dcItem).join("")}</ul></div>`).join(""));
certCarousel(document.querySelector("#dc-carousel"));
put("certs", SITE.certificates.map(cert).join(""));
if ($("#dc-count")) $("#dc-count").textContent = SITE.datacamp.reduce((n, g) => n + g.items.length, 0) + " courses";
put("com", SITE.community.map((c, i) => `<article class="opens">${c.img ? `<div class="shot ${c.fit || ""}">${pic(c.img, c.title)}</div>` : ""}<div><p class="when">${c.when}</p><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p><p class="links"><button type="button" class="more-link" data-com="${i}">View<span class="sr"> ${esc(c.title)}</span></button></p></div></article>`).join(""));
put("about-text", SITE.about.map((p) => `<p>${esc(p)}</p>`).join(""));
put("interests", SITE.interests.map(([n, i]) => `<li>${pic(i, n)}<span>${n}</span></li>`).join(""));

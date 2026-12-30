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
  $("#stamp-toggle").addEventListener("click", (e) => {
    const on = $("#stamps").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", on);
    e.currentTarget.textContent = on ? "Show fewer stamps" : `Show all ${STAMPS.length} stamps`;
  });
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

const card = (p) => `<article class="opens${p.inc ? " inc" : ""}">${media(p)}<div class="body"><p class="tag">${esc(p.tag)}</p><h4>${esc(p.name)}</h4><p class="sum">${esc(p.summary)}</p>${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}${chips(p.stack.slice(0, 4))}
  <p class="links"><button type="button" class="more-link" data-project="${esc(p.name)}">View project<span class="sr"> ${esc(p.name)}</span></button>${p.links.filter((l) => !l[1].startsWith("assets/")).slice(0, 1).map(ext).join("")}</p></div></article>`;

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
put("edu", SITE.education.map((x) => `<li><p class="when">${x.when}</p><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>${x.img ? `<div class="edu-photo">${pic(x.img, x.title)}</div>` : ""}</li>`).join(""));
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

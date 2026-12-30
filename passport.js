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
  put("stops", `<a href="${prev.id}.html"><span>← Previous stop</span><b>${name(prev)} · ${prev.label}</b></a><a href="${next.id}.html"><span>Next stop →</span><b>${name(next)} · ${next.label}</b></a>`);
}

const media = (p) => p.img ? `<div class="shot${p.tall ? " tall" : ""}">${pic(p.img, p.name + " preview")}</div>` : cover(p.cover);
const chips = (list) => `<ul class="chips">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

const card = (p) => `<article>${media(p)}<div class="body"><p class="tag">${esc(p.tag)}</p><h4>${esc(p.name)}</h4><p class="sum">${esc(p.summary)}</p>${chips(p.stack.slice(0, 4))}
  <p class="links">${p.problem ? `<button type="button" class="more-link" data-project="${esc(p.name)}">Details</button>${p.links.slice(0, 1).map(ext).join("")}` : p.links.slice(0, 2).map(ext).join("")}</p></div></article>`;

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

  document.body.insertAdjacentHTML("beforeend", `<dialog id="detail" aria-labelledby="detail-h"></dialog>`);
  const box = $("#detail");
  $("#groups").addEventListener("click", (e) => {
    const t = e.target.closest("[data-group]"), d = e.target.closest("[data-project]");
    if (t) { open.has(t.dataset.group) ? open.delete(t.dataset.group) : open.add(t.dataset.group); draw(); }
    if (d) {
      const p = all.find((x) => x.name === d.dataset.project);
      box.innerHTML = `<form method="dialog"><button class="close" aria-label="Close">×</button></form><p class="tag">${esc(p.tag)}</p><h3 id="detail-h">${esc(p.name)}</h3><p>${esc(p.summary)}</p>
        <h4>Problem</h4><p>${esc(p.problem)}</p><h4>My role: ${esc(p.role)}</h4><ul>${p.did.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>${chips(p.stack)}${links(p.links)}`;
      box.showModal();
    }
  });
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
}

put("exp", SITE.experience.map((x) => `<li><p class="when">${x.when}</p><h3>${x.role}</h3><p class="tag">${x.org}</p><ul>${x.points.map((p) => `<li>${p}</li>`).join("")}</ul></li>`).join(""));
put("edu", SITE.education.map((x) => `<li><p class="when">${x.when}</p><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join(""));
put("skills", SITE.skills.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(""));
put("ach", SITE.achievements.map((a) => `<article>${media({ ...a, name: a.title })}<div><p class="when">${a.when}</p><h3>${a.title}</h3><p>${a.text}</p></div></article>`).join(""));
const cert = (c) => `<a href="assets/img/${c.img}.webp" target="_blank">${pic(c.img, c.title + " certificate")}<span>${esc(c.title)}</span></a>`;
const dcLink = ([title, id]) => `<li><a href="https://www.datacamp.com/statement-of-accomplishment/course/${id}" target="_blank" rel="noopener">${esc(title)}</a></li>`;
put("datacamp", SITE.datacamp.map((g) => `<div><h4>${esc(g.group)}</h4><ul>${g.items.map(dcLink).join("")}</ul></div>`).join(""));
put("certs", SITE.certificates.map(cert).join(""));
if ($("#dc-count")) $("#dc-count").textContent = SITE.datacamp.reduce((n, g) => n + g.items.length, 0) + " courses";
put("com", SITE.community.map((c) => `<article>${c.img ? `<div class="shot ${c.fit || ""}">${pic(c.img, c.title)}</div>` : ""}<div><p class="when">${c.when}</p><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div></article>`).join(""));
put("about-text", SITE.about.map((p) => `<p>${esc(p)}</p>`).join(""));
put("interests", SITE.interests.map(([n, i]) => `<li>${pic(i, n)}<span>${n}</span></li>`).join(""));

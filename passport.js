document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter></svg>`);
$("#hero-art").innerHTML = HERO;

const KEY = "passport-visited";
let visited = new Set();
try { visited = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) { /* storage unavailable */ }

put("stamps", STAMPS.map((s) => `<li><button type="button" data-id="${s.id}">${stampSVG(s)}<span class="tick" aria-hidden="true">✓</span><span class="name">${s.label}</span></button></li>`).join(""));

function paint() {
  const done = STAMPS.filter((s) => visited.has(s.id)).length;
  $("#count").textContent = `${done} of ${STAMPS.length} visited`;
  $("#fill").style.width = (done / STAMPS.length) * 100 + "%";
  document.querySelectorAll("#stamps button").forEach((b) => {
    const on = visited.has(b.dataset.id);
    b.classList.toggle("visited", on);
    b.setAttribute("aria-label", STAMPS.find((s) => s.id === b.dataset.id).label + (on ? ", visited" : ""));
  });
}
paint();

$("#stamps").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  visited.add(b.dataset.id);
  try { localStorage.setItem(KEY, JSON.stringify([...visited])); } catch (err) { /* ignore */ }
  paint();
  b.classList.remove("stamping"); void b.offsetWidth; b.classList.add("stamping");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(() => document.getElementById(b.dataset.id).scrollIntoView({ behavior: calm ? "auto" : "smooth" }), calm ? 0 : 420);
});

const media = (p) => p.img ? `<div class="shot${p.tall ? " tall" : ""}">${pic(p.img, p.name + " preview")}</div>` : cover(p.cover);
const chips = (list) => `<ul class="chips">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

put("featured", SITE.featured.map((p) => `<article>${media(p)}<div>
  <p class="tag">${esc(p.tag)}</p><h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p>${chips(p.stack)}
  <details><summary>About this project</summary>
    <h4>Problem</h4><p>${esc(p.problem)}</p><h4>My role: ${esc(p.role)}</h4><ul>${p.did.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
  </details>${links(p.links)}</div></article>`).join(""));

const card = (p) => `<article>${media(p)}<div><p class="tag">${esc(p.tag)}</p><h4>${esc(p.name)}</h4><p>${esc(p.summary)}</p>${chips(p.stack)}${links(p.links)}</div></article>`;
const TYPES = ["All", "Hackathon", "Personal", "Industry", "Coursework", "Professional"];
let type = "All", expanded = false;
put("filters", TYPES.map((t) => `<button type="button" aria-pressed="${t === "All"}">${t}</button>`).join(""));
$("#more").insertAdjacentHTML("afterend", `<button type="button" class="show-all" id="show-all"></button>`);
function showMore() {
  const list = SITE.more.filter((p) => type === "All" || p.type === type);
  put("more", (type === "All" && !expanded ? list.slice(0, 6) : list).map(card).join(""));
  const btn = $("#show-all");
  btn.hidden = !(type === "All" && list.length > 6);
  btn.textContent = expanded ? "Show fewer projects" : `Show all ${list.length} projects`;
}
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  type = b.textContent;
  document.querySelectorAll("#filters button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  showMore();
});
$("#show-all").addEventListener("click", () => { expanded = !expanded; showMore(); });
showMore();

put("exp", SITE.experience.map((x) => `<li><p class="when">${x.when}</p><h3>${x.role}</h3><p class="tag">${x.org}</p><ul>${x.points.map((p) => `<li>${p}</li>`).join("")}</ul></li>`).join(""));
put("edu", SITE.education.map((x) => `<li><p class="when">${x.when}</p><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join(""));
put("skills", SITE.skills.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(""));
put("ach", SITE.achievements.map((a) => `<article><p class="when">${a.when}</p><h3>${a.title}</h3><p>${a.text}</p></article>`).join(""));
const cert = (c) => `<a href="assets/img/${c.img}.webp" target="_blank">${pic(c.img, c.title + " certificate")}<span>${esc(c.title)}</span></a>`;
const dcLink = ([title, id]) => `<li><a href="https://www.datacamp.com/statement-of-accomplishment/course/${id}" target="_blank" rel="noopener">${esc(title)}</a></li>`;
put("datacamp", SITE.datacamp.map((g) => `<div><h4>${esc(g.group)}</h4><ul>${g.items.map(dcLink).join("")}</ul></div>`).join(""));
put("certs", SITE.certificates.map(cert).join(""));
$("#dc-count").textContent = SITE.datacamp.reduce((n, g) => n + g.items.length, 0) + " courses";
put("com", SITE.community.map((c) => `<article>${c.img ? `<div class="shot ${c.fit || ""}">${pic(c.img, c.title)}</div>` : ""}<div><p class="when">${c.when}</p><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div></article>`).join(""));
put("about-text", SITE.about.map((p) => `<p>${esc(p)}</p>`).join(""));
put("interests", SITE.interests.map(([n, i]) => `<li>${pic(i, n)}<span>${n}</span></li>`).join(""));

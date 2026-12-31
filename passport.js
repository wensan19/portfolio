// stamp page photos from Wikimedia Commons
const PHOTOS = {
  "projects": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Singapore_Marina_Bay_Dusk_2018-02-27.jpg/1280px-Singapore_Marina_Bay_Dusk_2018-02-27.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Singapore_Marina_Bay_Dusk_2018-02-27.jpg",
    "alt": "Marina Bay, Singapore at dusk",
    "who": "Benh LIEU SONG",
    "lic": "CC BY-SA 4.0",
    "licUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "experience": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Sydney_Opera_House_and_Harbour_Bridge_Dusk_%283%29_2019-06-21.jpg/1280px-Sydney_Opera_House_and_Harbour_Bridge_Dusk_%283%29_2019-06-21.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_and_Harbour_Bridge_Dusk_%283%29_2019-06-21.jpg",
    "alt": "Sydney Opera House and Harbour Bridge at dusk",
    "who": "Benh LIEU SONG",
    "lic": "CC BY-SA 4.0",
    "licUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "education": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Big_Ben_at_sunset_-_2014-10-27_17-30.jpg/1280px-Big_Ben_at_sunset_-_2014-10-27_17-30.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Big_Ben_at_sunset_-_2014-10-27_17-30.jpg",
    "alt": "Big Ben in London at sunset",
    "who": "Colin",
    "lic": "CC BY-SA 4.0",
    "licUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "achievements": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Mount_Fuji_at_sunset%2C_March_2025.jpg/1280px-Mount_Fuji_at_sunset%2C_March_2025.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Mount_Fuji_at_sunset%2C_March_2025.jpg",
    "alt": "Mount Fuji at sunset",
    "who": "Romain Guy",
    "lic": "CC0",
    "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "certificates": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Gyeonghoeru_%28Royal_Banquet_Hall%29_at_Gyeongbokgung_Palace%2C_Seoul.jpg/1280px-Gyeonghoeru_%28Royal_Banquet_Hall%29_at_Gyeongbokgung_Palace%2C_Seoul.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Gyeonghoeru_%28Royal_Banquet_Hall%29_at_Gyeongbokgung_Palace%2C_Seoul.jpg",
    "alt": "Gyeongbokgung Palace in Seoul",
    "who": "Frank Schulenburg",
    "lic": "CC BY-SA 4.0",
    "licUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "community": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Badaling_China_Great-Wall-of-China-01.jpg/1280px-Badaling_China_Great-Wall-of-China-01.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Badaling_China_Great-Wall-of-China-01.jpg",
    "alt": "The Great Wall of China at Badaling",
    "who": "CEphoto, Uwe Aranas",
    "lic": "CC BY-SA 3.0",
    "licUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "about": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Colosseum_in_Rome-April_2007-1-_copie_2B.jpg/1280px-Colosseum_in_Rome-April_2007-1-_copie_2B.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome-April_2007-1-_copie_2B.jpg",
    "alt": "The Colosseum in Rome at night",
    "who": "Diliff",
    "lic": "CC BY-SA 2.5",
    "licUrl": "https://creativecommons.org/licenses/by-sa/2.5/"
  },
  "contact": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/The_sculptures_of_two_mythical_giant_demons%2C_Thotsakan_and_Sahatsadecha%2C_guarding_the_eastern_gate_of_the_main_chapel_of_Wat_Arun%2C_Bangkok.jpg/1280px-The_sculptures_of_two_mythical_giant_demons%2C_Thotsakan_and_Sahatsadecha%2C_guarding_the_eastern_gate_of_the_main_chapel_of_Wat_Arun%2C_Bangkok.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:The_sculptures_of_two_mythical_giant_demons%2C_Thotsakan_and_Sahatsadecha%2C_guarding_the_eastern_gate_of_the_main_chapel_of_Wat_Arun%2C_Bangkok.jpg",
    "alt": "Wat Arun in Bangkok at blue hour",
    "who": "BerryJ",
    "lic": "CC BY-SA 4.0",
    "licUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  }
};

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
  const ph = PHOTOS[document.body.dataset.page];
  if (ph) {
    const hero = $(".arrive");
    hero.classList.add("has-photo");
    hero.style.setProperty("--bg", `url("${ph.src}")`);
    hero.insertAdjacentHTML("beforeend", `<p class="arrive-credit">Photo: <a href="${ph.page}" target="_blank" rel="noopener">${ph.who}</a>, <a href="${ph.licUrl}" target="_blank" rel="noopener">${ph.lic}</a></p>`);
    const probe = new Image();
    probe.onerror = () => { hero.classList.remove("has-photo"); hero.querySelector(".arrive-credit")?.remove(); };
    probe.src = ph.src;
  }
  const prev = STAMPS[(i + STAMPS.length - 1) % STAMPS.length], next = STAMPS[(i + 1) % STAMPS.length];
  /* side arrows and arrow keys move between stops */
  $(".arrive").insertAdjacentHTML("beforeend", `<a class="arrow prev" href="${prev.id}.html" aria-label="Previous page: ${prev.label}"><span aria-hidden="true">←</span><em aria-hidden="true">${prev.label}</em></a><a class="arrow next" href="${next.id}.html" aria-label="Next page: ${next.label}"><span aria-hidden="true">→</span><em aria-hidden="true">${next.label}</em></a>`);
  document.addEventListener("keydown", (e) => {
    if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || document.querySelector("dialog[open]")) return;
    location.href = (e.key === "ArrowLeft" ? prev : next).id + ".html";
  });
  put("stops", `<a href="${prev.id}.html"><span>← Previous</span><b>${prev.label}</b></a><a href="${next.id}.html"><span>Next →</span><b>${next.label}</b></a>`);
}

const media = (p) => p.img ? `<div class="shot${p.tall ? " tall" : ""}${p.wide ? " wide" : ""}${p.fill ? " fill" : ""}">${pic(p.img, p.name + " preview")}</div>` : cover(p.cover);

const card = (p) => `<article class="opens${p.inc ? " inc" : ""}">${media(p)}<div class="body"><p class="tag">${esc(p.tag)}</p><h4>${esc(p.name)}</h4><p class="sum">${esc(p.summary)}</p>${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}${chips(p.stack.slice(0, 4))}
  <p class="links"><button type="button" class="more-link" data-project="${esc(p.name)}">View project<span class="sr"> ${esc(p.name)}</span></button>${p.links.filter((l) => !l[1].startsWith("assets/")).slice(0, 1).map(ext).join("")}</p></div></article>`;

if ($("#groups")) {
  const LIMIT = PAGE !== "home" ? Infinity : matchMedia("(max-width: 700px)").matches ? 2 : 3;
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
fold("com", PAGE === "home" ? 3 : Infinity, "community activities", SITE.community.map((c, i) => `<article class="opens">${c.img ? `<div class="shot ${c.fit || ""}">${pic(c.img, c.title)}</div>` : ""}<div><p class="when">${c.when}</p><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p><p class="links"><button type="button" class="more-link" data-com="${i}">View<span class="sr"> ${esc(c.title)}</span></button></p></div></article>`));
put("about-text", SITE.about.map((p) => `<p>${esc(p)}</p>`).join(""));
put("interests", SITE.interests.map(([n, i]) => `<li>${pic(i, n)}<span>${n}</span></li>`).join(""));

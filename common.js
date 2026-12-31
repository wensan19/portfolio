const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const ext = ([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}<span aria-hidden="true"> ↗</span></a>`;
const links = (list) => list.length ? `<p class="links">${list.map(ext).join("")}</p>` : "";
const pic = (name, alt, cls = "") => `<img class="${cls}" src="assets/img/${name}.webp?v=54" alt="${esc(alt)}" loading="lazy">`;
const GROUPS = [["Work", ["Professional", "Industry"]], ["Hackathons", ["Hackathon"]], ["Personal", ["Personal"]], ["School", ["Coursework"]]];
const FEATURED_TYPE = { Kaki: "Hackathon", RippleFix: "Hackathon", Thryve: "Personal" };
const inGroup = (list, types) => list.filter((p) => types.includes(p.type || FEATURED_TYPE[p.name]));
/* long lists show the first few, with a button for the rest */
const fold = (id, limit, label, items) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = items.join("");
  if (items.length <= limit) return;
  const rest = [...el.children].slice(limit), b = document.createElement("button");
  b.type = "button"; b.className = "show-all";
  const set = (open) => { rest.forEach((x) => { x.hidden = !open; }); b.textContent = open ? "Show fewer" : `Show all ${items.length} ${label}`; b.setAttribute("aria-expanded", open); };
  b.addEventListener("click", () => set(b.getAttribute("aria-expanded") !== "true"));
  el.after(b); set(false);
};
const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
document.querySelectorAll("[data-link]").forEach((a) => {
  const key = a.dataset.link;
  a.href = key === "email" ? "mailto:" + SITE.email : SITE[key];
});

/* Carousel of the DataCamp certificates, shown under the course list. */
function certCarousel(root) {
  if (!root) return;
  const items = SITE.datacamp.flatMap((g) => g.items);
  root.innerHTML = `<div class="strip" tabindex="0">${items.map(([title, id], i) => `<figure><button type="button" data-zoom="${i}" aria-label="Enlarge certificate: ${title}"><img src="assets/certs/${id.slice(0, 8)}.webp" alt="DataCamp certificate: ${title}" width="1013" height="584" loading="lazy"></button></figure>`).join("")}</div>
    <div class="strip-bar"><button type="button" data-move="-1" aria-label="Previous certificate">←</button><span aria-live="polite"></span><button type="button" data-move="1" aria-label="Next certificate">→</button></div>
    <dialog class="zoom" aria-label="Certificate"><button type="button" class="zoom-close" aria-label="Close">×</button><img alt=""></dialog>`;
  const strip = root.querySelector(".strip"), count = root.querySelector(".strip-bar span"), zoom = root.querySelector("dialog");
  const step = () => strip.children[1].offsetLeft - strip.children[0].offsetLeft;
  const end = () => strip.scrollWidth - strip.clientWidth;
  const show = () => {
    if (!strip.clientWidth) return;
    const first = Math.round(strip.scrollLeft / step()) + 1;
    const last = Math.min(items.length, first + Math.max(1, Math.round(strip.clientWidth / step())) - 1);
    count.textContent = `${first === last ? first : `${first} to ${last}`} of ${items.length}`;
  };
  const go = (by) => {
    const next = strip.scrollLeft + by * step();
    const left = by > 0 && strip.scrollLeft >= end() - 2 ? 0 : by < 0 && strip.scrollLeft <= 2 ? end() : next;
    strip.scrollTo({ left, behavior: "smooth" });
  };
  root.addEventListener("click", (e) => {
    const move = e.target.closest("[data-move]"), pick = e.target.closest("[data-zoom]");
    if (move) go(Number(move.dataset.move));
    if (pick) {
      const img = pick.querySelector("img"), big = zoom.querySelector("img");
      big.src = img.src; big.alt = img.alt; zoom.showModal();
    }
    if (e.target === zoom || e.target.closest(".zoom-close")) zoom.close();
  });
  strip.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault(); e.stopPropagation(); go(e.key === "ArrowRight" ? 1 : -1);
  });
  strip.addEventListener("scroll", show, { passive: true });
  new ResizeObserver(show).observe(strip);
}

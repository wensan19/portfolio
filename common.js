const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const ext = ([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}<span aria-hidden="true"> ↗</span></a>`;
const links = (list) => list.length ? `<p class="links">${list.map(ext).join("")}</p>` : "";
const pic = (name, alt, cls = "") => `<img class="${cls}" src="assets/img/${name}.webp" alt="${esc(alt)}" loading="lazy">`;
const GROUPS = [["Work", ["Professional", "Industry"]], ["Hackathons", ["Hackathon"]], ["Personal", ["Personal"]], ["School", ["Coursework"]]];
const FEATURED_TYPE = { Kaki: "Hackathon", RippleFix: "Hackathon", Thryve: "Personal" };
const inGroup = (list, types) => list.filter((p) => types.includes(p.type || FEATURED_TYPE[p.name]));
const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
document.querySelectorAll("[data-link]").forEach((a) => {
  const key = a.dataset.link;
  a.href = key === "email" ? "mailto:" + SITE.email : SITE[key];
});

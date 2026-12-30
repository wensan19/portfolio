/* The expanded view used by both the passport pages and the simple page. */
const chips = (list) => `<ul class="chips">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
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

/* YouTube links play inside the site. The link under the player is the fallback. */
const youtubeId = (url) => (url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/) || [])[1];
const player = (id, name) => `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(name)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><p class="links">${ext(["Watch on YouTube", `https://www.youtube.com/watch?v=${id}`])}</p>`;
const details = (key) => SITE.details[key] ? `<h4>In detail</h4><ul class="points">${SITE.details[key].map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
const big = (name, alt) => `<figure class="big">${pic(name, alt)}</figure>`;

function openProject(p) {
  const outside = p.links.filter((l) => !l[1].startsWith("assets/") && !youtubeId(l[1]));
  const about = `${p.img ? big(p.img, p.name + " preview") : ""}<p>${esc(p.summary)}</p>${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
    ${p.problem ? `<h4>Problem</h4><p>${esc(p.problem)}</p><h4>My role: ${esc(p.role)}</h4><ul>${p.did.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${details(p.name)}
    ${(p.gallery || []).filter((g) => g !== p.img).map((g) => big(g, p.name)).join("")}${chips(p.stack)}${links([...outside, ...p.links.filter((l) => l[1].endsWith(".ipynb"))].filter((l, i, all) => all.indexOf(l) === i))}`;
  const parts = [["", about]];
  (p.slides || []).forEach((set) => parts.push([set[0], slides(set)]));
  (p.notebooks || []).forEach(([title, src]) => parts.push([title, `<iframe class="notebook" src="${src}" title="${esc(title)}" loading="lazy"></iframe><p class="links"><a href="${src}" target="_blank" rel="noopener">Read full screen</a></p>`]));
  if (p.video) parts.push([p.videoTitle || "Demo video", `<video controls playsinline preload="metadata" src="${p.video}#t=1">${p.captions ? `<track kind="captions" src="${p.captions}" srclang="en" label="English">` : ""}</video>`]);
  p.links.forEach(([label, url]) => { const id = youtubeId(url); if (id) parts.push([label, player(id, `${p.name} video`)]); });
  openBox(`<p class="tag">${esc(p.tag)}</p><h3 id="detail-h">${esc(p.name)}</h3>`, parts);
}
const openPhoto = (tag, title, img, text) => openBox(`<p class="tag">${esc(tag)}</p><h3 id="detail-h">${esc(title)}</h3>`, [["", `${img ? big(img, title) : ""}<p>${esc(text)}</p>${details(title)}`]]);

document.addEventListener("click", (e) => {
  const v = e.target.closest("a[href]"), vid = v && !box.contains(v) && youtubeId(v.href);
  if (vid && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
    e.preventDefault();
    const card = v.closest("article"), name = card?.querySelector("h3")?.textContent || "Video";
    openBox(`<h3 id="detail-h">${esc(name)}</h3>`, [["", player(vid, `${name} video`)]]);
    document.documentElement.classList.add("locked");
    return;
  }
  const d = e.target.closest("[data-project]"), c = e.target.closest("[data-com]"), r = e.target.closest("[data-cert]");
  if (d) openProject([...SITE.featured, ...SITE.more].find((x) => x.name === d.dataset.project));
  else if (c) { const x = SITE.community[c.dataset.com]; openPhoto(x.when, x.title, x.img, x.text); }
  else if (r && !e.metaKey && !e.ctrlKey) { e.preventDefault(); const x = SITE.certificates[r.dataset.cert]; openPhoto("Certificate", x.title, x.img, x.text); }
  else return;
  document.documentElement.classList.add("locked");
});

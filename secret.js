/* What makes me me: squish the ingredients, mix them, meet the unicorn. */
(() => {
  const $ = (s) => document.querySelector(s);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- the recipe ---------- */
  const ING = [
    { amt: "A cup of", name: "Curiosity", color: "#ffd66b", shape: "star", line: "I love learning new tools and ideas, and I learn best by building something with them." },
    { amt: "A spoon of", name: "Empathy", color: "#ffa6c0", shape: "lily", line: "Growing up with deaf parents taught me patience and to see things from another person's point of view." },
    { amt: "A pinch of", name: "Wanderlust", color: "#ffc6da", shape: "castle", line: "I have visited 21 countries so far." },
    { amt: "A scoop of", name: "Problem solving", color: "#c9b3f5", shape: "laptop", line: "I like starting from a real problem, often a personal one, and building something that helps." },
    { amt: "A dash of", name: "Business sense", color: "#ffd08a", shape: "sprinkles", line: "My minor in Business helps me think about who a tool is for and whether it is worth building." },
    { amt: "A sprinkle of", name: "Creativity", color: "#cdb6ff", shape: "yarn", line: "Crochet flowers, vlogging and design work keep my creative side busy." }
  ];
  const FACTS = [
    "I have visited 21 countries.",
    "I once took a pizza and gelato making class in Italy, and I have the certificate to prove it.",
    "I am the eldest of three siblings.",
    "I know basic sign language.",
    "I make crochet flowers.",
    "Skiing is one of my favourite things to do.",
    "Vlogging is one of my hobbies.",
    "My team Kaki won 1st place at the AWS SLA Geospatial Innovation Challenge 2026.",
    "I built CompanionCall for my grandfather, so he could talk to familiar people whenever he wanted comfort.",
    "I have completed 17 DataCamp courses.",
    "As a group leader at a SwiftUI boot camp, I presented our app at Apple.",
    "I help run AI workshops as part of the SP AI Interest Group exco.",
    "I speak English and Chinese.",
    "I am taking a minor in Business alongside my diploma in Applied AI & Analytics.",
    "I led the only Singapore Polytechnic team to reach the Top 10 at the AI-GNITION hackathon."
  ];

  /* ---------- clay drawings ---------- */
  const face = (x, y, s = 1, ink = "#4a2d5e") => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-8" cy="0" r="2.9" fill="${ink}"/><circle cx="8" cy="0" r="2.9" fill="${ink}"/><circle cx="-7" cy="-1" r=".9" fill="#fff"/><circle cx="9" cy="-1" r=".9" fill="#fff"/><path d="M-4 5q4 4 8 0" stroke="${ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="-15" cy="5" rx="4.6" ry="2.6" fill="#ff7fa6" opacity=".45"/><ellipse cx="15" cy="5" rx="4.6" ry="2.6" fill="#ff7fa6" opacity=".45"/></g>`;
  const gloss = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" filter="url(#blur3)"/>`;
  const starPts = () => { let p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 19 : 40, a = -Math.PI / 2 + i * Math.PI / 5; p.push((50 + r * Math.cos(a)).toFixed(1) + "," + (54 + r * Math.sin(a)).toFixed(1)); } return p.join(" "); };
  /* ingredient pictures: art, a flat silhouette for the wax coat, where the shine and cracks sit */
  const F1 = (n) => n.toFixed(1);
  const sparkle4 = (x, y, r, c = "#fff") => `<path d="M${x} ${y - r}Q${x + r * .18} ${y - r * .18} ${x + r} ${y}Q${x + r * .18} ${y + r * .18} ${x} ${y + r}Q${x - r * .18} ${y + r * .18} ${x - r} ${y}Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z" fill="${c}"/>`;
  const ICON = {
    star: () => {
      const pts = starPts();
      return { gx: 36, gy: 36, cx: 58, cy: 44, defs: `<radialGradient id="gStar" cx=".4" cy=".3" r=".75"><stop offset="0" stop-color="#fff4b8"/><stop offset=".55" stop-color="#ffd760"/><stop offset="1" stop-color="#f2ae35"/></radialGradient>`,
        art: `<g filter="url(#claySoft)"><polygon points="${pts}" fill="url(#gStar)" stroke="url(#gStar)" stroke-width="12" stroke-linejoin="round"/></g>
          <path d="M37 55q4.5 4 9 0M54 55q4.5 4 9 0" fill="none" stroke="#7a4b2a" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M45 62q5 4 10 0" fill="none" stroke="#7a4b2a" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="33" cy="61" rx="5" ry="3" fill="#ff8fa8" opacity=".45"/><ellipse cx="67" cy="61" rx="5" ry="3" fill="#ff8fa8" opacity=".45"/>
          ${sparkle4(30, 44, 4)}${sparkle4(66, 70, 3.4)}${sparkle4(56, 34, 2.6)}`,
        sil: `<polygon points="${pts}" stroke="#000" stroke-width="12" stroke-linejoin="round"/>` };
    },
    lily: () => {
      let petals = "", sil = "", veins = "", stam = "";
      for (let i = 0; i < 6; i++) {
        const a = -90 + i * 60 + (i % 2 ? 30 : 0) * 0, d = `M0 0C11 -8 14 -28 0 -44C-14 -28 -11 -8 0 0Z`;
        const tr = `translate(50 54) rotate(${a + 90}) scale(${i % 2 ? .9 : 1})`;
        petals += `<path d="${d}" transform="${tr}" fill="url(#gLily)" stroke="#f6bdd3" stroke-width=".8"/>`;
        veins += `<path d="M0 -4C1 -16 0 -28 0 -38" transform="${tr}" fill="none" stroke="#f290b6" stroke-width="1.1" opacity=".7"/>`;
        sil += `<path d="${d}" transform="${tr}"/>`;
      }
      for (let i = 0; i < 6; i++) { const a = (i * 60 + 20) * Math.PI / 180, x = 50 + Math.cos(a) * 15, y = 54 + Math.sin(a) * 15 - 4; stam += `<path d="M50 54Q${F1((50 + x) / 2)} ${F1((54 + y) / 2 - 4)} ${F1(x)} ${F1(y)}" stroke="#f4c94e" stroke-width="1.5" fill="none"/><ellipse cx="${F1(x)}" cy="${F1(y)}" rx="2.4" ry="1.7" fill="#ee9a3c"/>`; }
      return { gx: 40, gy: 26, cx: 50, cy: 40, defs: `<radialGradient id="gLily" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#f27fae"/><stop offset=".45" stop-color="#fbb8d2"/><stop offset="1" stop-color="#fff6fa"/></radialGradient><linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bff0bb"/><stop offset="1" stop-color="#78c886"/></linearGradient>`,
        art: `<path d="M50 70C30 66 10 76 2 92C22 94 40 86 50 70Z" fill="url(#gLeaf)"/><path d="M50 70C70 66 90 74 98 88C78 92 60 86 50 70Z" fill="url(#gLeaf)"/><path d="M48 72C34 76 20 84 8 90M52 72C66 75 80 81 92 86" stroke="#5fae70" stroke-width="1" fill="none" opacity=".7"/>
          ${petals}${veins}<circle cx="50" cy="54" r="4" fill="#d9e98a"/>${stam}`, sil };
    },
    castle: () => {
      const sil = `<rect x="20" y="54" width="60" height="38" rx="3"/><rect x="39" y="32" width="22" height="60" rx="2"/><rect x="14" y="42" width="16" height="50" rx="2"/><rect x="70" y="42" width="16" height="50" rx="2"/><polygon points="36,34 64,34 50,6"/><polygon points="11,44 33,44 22,20"/><polygon points="67,44 89,44 78,20"/>`;
      let cren = "";
      for (let x = 22; x < 80; x += 8) if (x < 37 || x > 60) cren += `<rect x="${x}" y="50" width="5" height="6" rx="1" fill="#ffd2e2"/>`;
      return { gx: 30, gy: 58, cx: 46, cy: 62, defs: `<linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ef"/><stop offset="1" stop-color="#f9c2d6"/></linearGradient><linearGradient id="gRoofP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb4d0"/><stop offset="1" stop-color="#ee8fb8"/></linearGradient><linearGradient id="gRoofB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe0ff"/><stop offset="1" stop-color="#8fbdf0"/></linearGradient>`,
        art: `<path d="M50 6V-4M22 20V12M78 20V12" stroke="#c9a6e6" stroke-width="1.4"/><path d="M50 -4L60 -1L50 2Z" fill="#f49ac0"/><path d="M22 12L30 14.5L22 17Z" fill="#9cc8f5"/><path d="M78 12L86 14.5L78 17Z" fill="#9cc8f5"/>
          ${cren}<rect x="20" y="54" width="60" height="38" rx="3" fill="url(#gWall)"/><rect x="14" y="42" width="16" height="50" rx="2" fill="url(#gWall)"/><rect x="70" y="42" width="16" height="50" rx="2" fill="url(#gWall)"/><rect x="39" y="32" width="22" height="60" rx="2" fill="url(#gWall)"/>
          <polygon points="36,34 64,34 50,6" fill="url(#gRoofP)" stroke="url(#gRoofP)" stroke-width="3" stroke-linejoin="round"/><polygon points="11,44 33,44 22,20" fill="url(#gRoofB)" stroke="url(#gRoofB)" stroke-width="3" stroke-linejoin="round"/><polygon points="67,44 89,44 78,20" fill="url(#gRoofB)" stroke="url(#gRoofB)" stroke-width="3" stroke-linejoin="round"/>
          <path d="M44 92V80a6 6 0 0 1 12 0V92Z" fill="#b99cec"/><path d="M47 46a3 3 0 0 1 6 0v6h-6Z" fill="#c9a9ee"/><path d="M19 58a3 3 0 0 1 6 0v6h-6ZM75 58a3 3 0 0 1 6 0v6h-6Z" fill="#c9a9ee"/>
          <path d="M50 70c-2-3-6-1-4 2l4 3 4-3c2-3-2-5-4-2Z" fill="#f38fb5"/>`, sil };
    },
    laptop: () => {
      let keys = "", stars = "";
      for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) keys += `<rect x="${F1(16 + k * 7.6 - r * 1.2)}" y="${F1(80 + r * 3.4)}" width="5.6" height="2.3" rx=".8" fill="#e8ddff"/>`;
      for (let i = 0; i < 12; i++) stars += `<circle cx="${F1(28 + Math.random() * 44)}" cy="${F1(30 + Math.random() * 36)}" r="${F1(.5 + Math.random())}" fill="#fff"/>`;
      return { gx: 30, gy: 30, cx: 54, cy: 46, defs: `<linearGradient id="gScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fc4ff"/><stop offset=".5" stop-color="#d9b4f6"/><stop offset="1" stop-color="#ffc0dc"/></linearGradient><linearGradient id="gLap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2d3ff"/><stop offset="1" stop-color="#b9a0ee"/></linearGradient>`,
        art: `<rect x="18" y="18" width="64" height="58" rx="7" fill="url(#gLap)"/><rect x="24" y="24" width="52" height="46" rx="3" fill="url(#gScreen)"/>
          <path d="M34 50c6-12 22-14 30-4c-8-4-18-2-22 6c6-4 14-2 16 2" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/>${stars}${sparkle4(66, 34, 3)}
          <path d="M8 92L16 76H84L92 92Z" fill="url(#gLap)" stroke="url(#gLap)" stroke-width="3" stroke-linejoin="round"/>${keys}<rect x="42" y="89" width="16" height="2.4" rx="1.2" fill="#d6c7fb"/><circle cx="50" cy="21" r="1" fill="#f3edff"/>`,
        sil: `<rect x="18" y="18" width="64" height="58" rx="7"/><path d="M8 92L16 76H84L92 92Z" stroke="#000" stroke-width="3" stroke-linejoin="round"/>` };
    },
    sprinkles: () => {
      const cols = ["#ff9fc2", "#ffd25e", "#9fe3c1", "#9cc8f5", "#c7a8f5", "#ffb48a"];
      let art = "", sil = "";
      for (let i = 0; i < 34; i++) {
        const a = i * 2.39996, r = Math.sqrt((i + .5) / 34) * 45, x = 50 + Math.cos(a) * r, y = 52 + Math.sin(a) * r * .95, c = cols[i % cols.length], rot = Math.random() * 180;
        const k = i % 9;
        let sh;
        if (k === 0) sh = `<path d="${sparkle4(0, 0, 6).match(/d="([^"]+)"/)[1]}" transform="translate(${F1(x)} ${F1(y)})" fill="#ffd25e"/>`;
        else if (k === 4) sh = `<circle cx="${F1(x)}" cy="${F1(y)}" r="3.2" fill="${c}"/>`;
        else sh = `<rect x="${F1(x - 6)}" y="${F1(y - 1.9)}" width="12" height="4.6" rx="2.3" transform="rotate(${F1(rot)} ${F1(x)} ${F1(y)})" fill="${c}"/>`;
        art += sh; sil += sh.replace(/ fill="[^"]+"/, "");
      }
      const moon = `<path d="M70 26a10 10 0 1 0 8 15a8 8 0 1 1-8-15Z" fill="#c7a8f5"/>`;
      return { gx: 40, gy: 40, cx: 50, cy: 52, defs: "", art: art + moon, sil: sil + moon.replace(/ fill="[^"]+"/, "") };
    },
    yarn: () => {
      let wraps = "";
      for (let i = 0; i < 7; i++) wraps += `<path d="M${22 + i * 3} ${38 + i * 7}C${40 + i * 2} ${28 + i * 8} ${62 - i} ${36 + i * 6} ${74 - i * 2} ${30 + i * 8}" fill="none" stroke="#a98ae6" stroke-width="1.6" opacity=".55"/>`;
      let fl = "";
      for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; fl += `<circle cx="${F1(76 + Math.cos(a) * 7)}" cy="${F1(30 + Math.sin(a) * 7)}" r="6" fill="#ffb3cf" stroke="#fff" stroke-width="1" stroke-dasharray="1.6 1.8"/>`; }
      return { gx: 32, gy: 46, cx: 44, cy: 58, defs: `<radialGradient id="gYarn" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#efe4ff"/><stop offset=".6" stop-color="#cdb6ff"/><stop offset="1" stop-color="#a98ae6"/></radialGradient>`,
        art: `<path d="M24 80C12 88 14 96 28 94S50 92 56 98" fill="none" stroke="#bea4f2" stroke-width="2.4" stroke-linecap="round"/>
          <rect x="62" y="36" width="5" height="62" rx="2.5" transform="rotate(28 64 67)" fill="#ffd9a8"/><path d="M73 40q4-6 0-9" stroke="#e8b97e" stroke-width="3" fill="none" stroke-linecap="round" transform="rotate(28 64 67)"/>
          <circle cx="46" cy="60" r="31" fill="url(#gYarn)"/>${wraps}<path d="M22 56C34 70 58 78 74 66M28 74C40 82 56 84 68 78" fill="none" stroke="#a98ae6" stroke-width="1.6" opacity=".5"/>
          ${fl}<circle cx="76" cy="30" r="4.4" fill="#fff0a3"/>`,
        sil: `<circle cx="46" cy="60" r="31"/>` };
    }
  };
  // jagged crack lines spreading from one point, drawn in three rounds
  const crackSet = (cx, cy, n, len, seed) => {
    let d = "";
    for (let i = 0; i < n; i++) {
      let a = seed + i * (Math.PI * 2 / n) + (Math.random() - .5) * .8, x = cx, y = cy, p = `M${x.toFixed(1)} ${y.toFixed(1)}`;
      const steps = 4 + Math.floor(Math.random() * 3);
      for (let k = 0; k < steps; k++) { a += (Math.random() - .5) * 1.1; const l = len / steps * (.7 + Math.random() * .6); x += Math.cos(a) * l; y += Math.sin(a) * l; p += `L${x.toFixed(1)} ${y.toFixed(1)}`; }
      d += `<path class="ck" pathLength="1" d="${p}"/>`;
    }
    return d;
  };
  const shapeSVG = (g, idx) => {
    const ic = ICON[g.shape](), id = "wax" + idx, sx = ic.gx, sy = ic.gy;
    const sheen = `<path d="M${sx - 10} ${sy + 12}Q${sx - 8} ${sy - 4} ${sx + 10} ${sy - 9}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".95"/><circle cx="${sx + 17}" cy="${sy - 10}" r="2.6" fill="#fff"/>`;
    return `<svg viewBox="-6 -10 112 116" aria-hidden="true"><defs>${ic.defs}<clipPath id="${id}">${ic.sil}</clipPath></defs>
      ${ic.art}
      <g class="wax" clip-path="url(#${id})"><rect x="-10" y="-10" width="120" height="120" fill="#fff" opacity=".3"/>${sheen}</g>
      <g class="cracks" clip-path="url(#${id})" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <g class="st st1">${crackSet(ic.cx, ic.cy, 4, 32, Math.random() * 6)}</g>
        <g class="st st2">${crackSet(ic.cx - 8, ic.cy + 12, 5, 38, Math.random() * 6)}</g>
        <g class="st st3">${crackSet(ic.cx + 6, ic.cy + 18, 6, 44, Math.random() * 6)}</g>
      </g></svg>`;
  };

  const BOWL = (() => {
    const F = (n) => n.toFixed(1);
    let arms = "";
    const hues = ["#ff9fc6", "#ffc98a", "#fff09a", "#a8ecc4", "#a6d2ff", "#cdb2ff"];
    for (let k = 0; k < 6; k++) {
      let d = "";
      for (let i = 0; i <= 40; i++) { const t = i / 40, r = 6 + 110 * t, a = t * 7.5 + k * Math.PI / 3; d += (i ? "L" : "M") + F(Math.cos(a) * r) + " " + F(Math.sin(a) * r); }
      arms += `<path d="${d}" stroke="${hues[k]}"/>`;
    }
    let lace = "", eye = "";
    const on = (th, off) => [150 - 129 * Math.cos(th), 94 + 31 * Math.sin(th) + off];
    let top = "", low = "";
    for (let i = 0; i <= 40; i++) { const [x, y] = on(Math.PI * i / 40, 2); top += (i ? "L" : "M") + F(x) + " " + F(y); }
    for (let i = 40; i >= 0; i--) { const [x, y] = on(Math.PI * i / 40, 11); low += "L" + F(x) + " " + F(y); }
    const N = 15;
    for (let i = 0; i < N; i++) {
      const [x0, y0] = on(Math.PI * i / N, 10), [x1, y1] = on(Math.PI * (i + 1) / N, 10), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, w = (x1 - x0) / 2;
      lace += `<path d="M${F(x0)} ${F(y0)}C${F(x0)} ${F(y0 + 13)} ${F(mx - w * .3)} ${F(my + 15)} ${F(mx)} ${F(my + 15)}S${F(x1)} ${F(y1 + 13)} ${F(x1)} ${F(y1)}Z"/>`;
      for (let k = -2; k <= 2; k++) eye += `<ellipse cx="${F(mx + k * w * .3)}" cy="${F(my + 9 - Math.abs(k) * 2.6 + (y1 - y0) * k * .15)}" rx="${F(Math.max(.5, w * .085))}" ry="1.7"/>`;
      eye += `<ellipse cx="${F(mx)}" cy="${F(my + 1)}" rx="${F(Math.max(.6, w * .2))}" ry="1.9"/>`;
    }
    return `<svg viewBox="0 0 300 236" aria-label="Mixing bowl" role="img">
      <defs>
        <clipPath id="bowlBody"><path d="M22 92C22 168 78 206 150 206S278 168 278 92Z"/></clipPath>
        <clipPath id="bowlIn"><ellipse cx="150" cy="94" rx="112" ry="22"/></clipPath>
        <linearGradient id="bowlG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdce9"/><stop offset="1" stop-color="#f6b3cc"/></linearGradient>
        <radialGradient id="liq" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#f6efff"/><stop offset="1" stop-color="#e3d6fa"/></radialGradient>
        <filter id="swb"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <ellipse cx="150" cy="224" rx="96" ry="9" fill="rgba(110,70,150,.14)"/>
      <path d="M104 196h92l-6 20q-40 8-80 0z" fill="#f2a9c4"/><ellipse cx="150" cy="216" rx="40" ry="5" fill="#ee9fbd"/>
      <path d="M22 92C22 168 78 206 150 206S278 168 278 92Z" fill="url(#bowlG)"/>
      <ellipse cx="66" cy="140" rx="16" ry="34" fill="#fff" opacity=".45" filter="url(#blur3)" transform="rotate(-18 66 140)"/>
      <g clip-path="url(#bowlBody)"><path d="${top}${low}Z" fill="#fffaf3"/><g fill="#fffaf3" stroke="#ecd9cf" stroke-width=".9" style="filter:drop-shadow(0 1.5px 1.5px rgba(150,70,110,.25))">${lace}</g><path d="${top}${low}Z" fill="#fffaf3"/><g fill="#eeb0c8">${eye}</g></g>
      <ellipse cx="150" cy="92" rx="128" ry="30" fill="#ffe4ee" stroke="#f7c4d8" stroke-width="1.2"/>
      <ellipse cx="150" cy="94" rx="112" ry="22" fill="url(#liq)"/>
      <g clip-path="url(#bowlIn)">
        <g transform="translate(150 94) scale(1 .2)"><g id="swirl" class="swirl" opacity="0" filter="url(#swb)" fill="none" stroke-width="22" stroke-linecap="round">${arms}</g></g>
        <g id="mix"></g>
      </g>
      <ellipse cx="108" cy="86" rx="26" ry="5" fill="#fff" opacity=".55" filter="url(#blur3)"/>
      <g transform="translate(0 8)"><ellipse cx="121" cy="158" rx="7.5" ry="8.5" fill="#3a2440"/><ellipse cx="179" cy="158" rx="7.5" ry="8.5" fill="#3a2440"/>
      <circle cx="124" cy="155" r="2.6" fill="#fff"/><circle cx="182" cy="155" r="2.6" fill="#fff"/><circle cx="119" cy="161" r="1.1" fill="#fff"/><circle cx="177" cy="161" r="1.1" fill="#fff"/>
      <path d="M141 168q9 9 18 0" fill="none" stroke="#3a2440" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="102" cy="170" rx="10" ry="5.5" fill="#ff8fb2" opacity=".45"/><ellipse cx="198" cy="170" rx="10" ry="5.5" fill="#ff8fb2" opacity=".45"/></g>
    </svg>`;
  })();

  const POOP = `<svg viewBox="0 0 100 92" aria-hidden="true"><g filter="url(#claySoft)">
      <path d="M8 80c0-12 15-18 42-18s42 6 42 18c0 6-19 9-42 9S8 86 8 80z" fill="#ffb3c8"/>
      <path d="M18 62c0-10 13-15 32-15s32 5 32 15c0 5-14 8-32 8s-32-3-32-8z" fill="#ffe08a"/>
      <path d="M28 46c0-8 10-12 22-12s22 4 22 12c0 4-10 6-22 6s-22-2-22-6z" fill="#a6e6c8"/>
      <path d="M44 35c-2-9 5-18 16-18c-2 6-5 11-9 15z" fill="#b9d6ff"/>
    </g>${face(50, 76, .8)}<g fill="#fff"><circle cx="30" cy="58" r="1.6"/><circle cx="66" cy="42" r="1.4"/><circle cx="72" cy="74" r="1.5"/></g></svg>`;

  /* the unicorn: smooth filled shapes, lit like a soft sculpture, in parts that can be touched */
  const unicornSVG = () => {
    const P = (n) => n.toFixed(1), rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
    // a tapered lock of hair (or blade of grass) along a curve
    const lock = (p, w, fill, op = 1) => {
      const L = [], Q = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16, m = 1 - t;
        const at = (k) => m * m * m * p[0][k] + 3 * m * m * t * p[1][k] + 3 * m * t * t * p[2][k] + t * t * t * p[3][k];
        const dv = (k) => m * m * (p[1][k] - p[0][k]) + 2 * m * t * (p[2][k] - p[1][k]) + t * t * (p[3][k] - p[2][k]);
        const dx = dv(0), dy = dv(1), l = Math.hypot(dx, dy) || 1, r = w * (.35 + .65 * Math.sin(Math.PI * Math.min(1, t * 1.25 + .2))) * Math.pow(m, .45) + .15;
        L.push(P(at(0) - dy / l * r) + " " + P(at(1) + dx / l * r)); Q.push(P(at(0) + dy / l * r) + " " + P(at(1) - dx / l * r));
      }
      return `<path d="M${L.concat(Q.reverse()).join("L")}Z" fill="${fill}" opacity="${op}"/>`;
    };
    const HAIR = ["#ffffff", "#fbf7ff", "#f1eafa", "#fff8f4", "#e9e0f5"];
    let tail = "", mane = "", grass = "", back = "", front = "";
    for (let i = 0; i < 13; i++) {
      const y = 176 + i * 1.9, e = i * 1.5;
      tail += lock([[98, y], [66 - e, y - 6 + e], [60 - e, 212 + e], [14 + i * 3.4, 220 + (i % 5) * 4]], rnd(4, 6.5), HAIR[i % 5]);
    }
    const crest = (t) => { const m = 1 - t, q = [[290, 72], [264, 84], [254, 122], [232, 141]]; return [0, 1].map((k) => m * m * m * q[0][k] + 3 * m * m * t * q[1][k] + 3 * m * t * t * q[2][k] + t * t * t * q[3][k]); };
    for (let i = 0; i < 17; i++) {
      const [x, y] = crest(1 - i / 16), l = rnd(38, 54);
      mane += lock([[x + 3, y - 1], [x - 13, y + 4], [x + 5, y + l * .55], [x - 8 + rnd(-5, 5), y + l]], rnd(4, 6), HAIR[(i * 2) % 5]);
    }
    for (let i = 0; i < 90; i++) {
      const x = rnd(4, 406), edge = 1 - Math.pow(Math.abs(x - 205) / 205, 2), y = rnd(226, 232 + 34 * edge), h = rnd(9, 24);
      const g = lock([[x, y], [x, y - h * .4], [x + rnd(-4, 4), y - h * .7], [x + rnd(-9, 9), y - h]], rnd(1.2, 2.2), pick(["#a5cf9c", "#8dbf8a", "#bfe0b0", "#d2ebc2"]), .9);
      if (y < 236) grass += g; else front += g;
    }
    for (let i = 0; i < 26; i++) {
      const x = rnd(8, 402), edge = 1 - Math.pow(Math.abs(x - 205) / 205, 2), y = rnd(236, 238 + 26 * edge), c = pick(["#f6a9ca", "#cfaef2", "#a9cdf6", "#ffc7a1", "#fbd0e4"]), r = rnd(2.4, 4.4);
      let p = "";
      for (let k = 0; k < 5; k++) { const a = k * 72 + i * 20; p += `<ellipse cx="0" cy="${P(-r)}" rx="${P(r * .62)}" ry="${P(r)}" transform="rotate(${a})"/>`; }
      front += `<g transform="translate(${P(x)} ${P(y)}) scale(1 .78)" fill="${c}">${p}<circle r="${P(r * .45)}" fill="#fff3b8"/></g>`;
    }
    const TORSO = "M88 206C78 184 88 156 116 149C140 144 158 154 182 155C204 155 218 146 232 140C250 126 258 98 280 78C286 72 294 69 302 71C306 72 310 75 314 80C324 92 336 104 343 114C347 120 344 127 337 128C330 129 324 126 318 121C312 117 307 116 303 115C301 128 304 146 303 162C302 184 292 204 272 212C236 221 150 224 112 221C98 219 92 214 88 206Z";
    return `<svg class="uni" viewBox="0 -24 410 296" role="img" aria-label="A white unicorn resting among flowers">
      <defs>
        <filter id="lit" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="h"/>
          <feDiffuseLighting in="h" surfaceScale="9" diffuseConstant="1.18" lighting-color="#fff" result="l"><feDistantLight azimuth="250" elevation="56"/></feDiffuseLighting>
          <feComponentTransfer in="l" result="t"><feFuncR type="table" tableValues=".56 .78 1 1"/><feFuncG type="table" tableValues=".5 .73 .98 1"/><feFuncB type="table" tableValues=".74 .9 1 1"/></feComponentTransfer>
          <feBlend in="SourceGraphic" in2="t" mode="multiply" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/>
        </filter>
        <filter id="litS" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="h"/>
          <feDiffuseLighting in="h" surfaceScale="4" diffuseConstant="1.18" lighting-color="#fff" result="l"><feDistantLight azimuth="250" elevation="56"/></feDiffuseLighting>
          <feComponentTransfer in="l" result="t"><feFuncR type="table" tableValues=".62 .82 1 1"/><feFuncG type="table" tableValues=".56 .78 .98 1"/><feFuncB type="table" tableValues=".78 .92 1 1"/></feComponentTransfer>
          <feBlend in="SourceGraphic" in2="t" mode="multiply" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/>
        </filter>
        <filter id="b4" filterUnits="userSpaceOnUse" x="-20" y="-40" width="460" height="340"><feGaussianBlur stdDeviation="4"/></filter>
        <filter id="b8" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>
        <linearGradient id="u-horn" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#e8c98f"/><stop offset=".5" stop-color="#fff3d6"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
        <clipPath id="u-hornc"><path d="M303 74L311 78L344 -10Z"/></clipPath><clipPath id="u-skin"><path d="${TORSO}"/></clipPath>
      </defs>
      <ellipse cx="205" cy="240" rx="190" ry="24" fill="#cfe8c2" filter="url(#b8)"/>${grass}
      <ellipse cx="200" cy="226" rx="138" ry="10" fill="#5f7d68" opacity=".38" filter="url(#b4)"/>
      <g class="p p-tail" data-part="tail"><g class="tail-in" filter="url(#litS)">${tail}</g></g>
      <g class="p p-legs" data-part="hooves" filter="url(#litS)">
        <path d="M236 200C250 206 272 214 292 217C300 218 301 227 293 228C268 229 244 224 230 216Z" fill="#ece5f6"/><path d="M290 216.500L303 219Q306 226 301 229L290 228.500Z" fill="#d9bd98"/>
      </g>
      <g class="p p-body" data-part="body">
        <path d="${TORSO}" fill="#fffdfc" filter="url(#lit)"/>
        <g clip-path="url(#u-skin)">
          <path d="M160 166C172 184 168 206 150 216" fill="none" stroke="#a894cf" stroke-width="7" opacity=".34" filter="url(#b4)"/>
          <path d="M240 154C234 174 238 194 252 208" fill="none" stroke="#a894cf" stroke-width="7" opacity=".3" filter="url(#b4)"/>
          <path d="M297 114C286 112 281 102 285 92" fill="none" stroke="#a894cf" stroke-width="4" opacity=".4" filter="url(#b4)"/>
          <ellipse cx="126" cy="172" rx="24" ry="14" fill="#fff" opacity=".8" filter="url(#b8)"/><ellipse cx="270" cy="170" rx="15" ry="18" fill="#fff" opacity=".8" filter="url(#b8)"/>
          <ellipse cx="338" cy="121" rx="10" ry="8" fill="#f0b3c4" opacity=".6" filter="url(#b4)"/>
        </g>
        <path d="M306 92C308 87 315 86 318 91C317 96 309 97 306 92Z" fill="#2c2145"/><circle cx="313.500" cy="90" r="1.300" fill="#fff"/>
        <path d="M304.500 91C307 85 315 84 319 90" fill="none" stroke="#6d5a8c" stroke-width="1.300" stroke-linecap="round"/>
        <path d="M336 116C339 114.500 341.500 117 340 119.500C338 120 336.500 118.500 336 116Z" fill="#8f7596"/><path d="M329 124.500C333 124.500 337 124 340 122.500" fill="none" stroke="#a58fae" stroke-width="1" stroke-linecap="round"/>
      </g>
      <g class="p p-legs" data-part="hooves" filter="url(#litS)">
        <path d="M104 190C116 178 146 184 156 200C170 210 190 215 206 217C214 219 214 228 206 229C176 230 134 230 114 222C102 214 98 200 104 190Z" fill="#fffdfc"/><path d="M204 216.500L218 219Q222 226 217 230L204 229.500Z" fill="#dfc39d"/>
        <path d="M262 186C276 184 290 192 304 201C312 204 320 206 334 208C341 209 341 217 334 218C318 219 306 218 296 215C280 212 264 206 258 198Z" fill="#fffdfc"/><path d="M332 207.500L346 209.500Q350 216 345 220L332 218.500Z" fill="#dfc39d"/>
      </g>
      <g class="p p-ears" data-part="ears"><g class="ears-in" filter="url(#litS)"><path d="M284 76C277 66 277 56 281 49C289 55 294 63 295 71Z" fill="#f1ebf8"/><path d="M293 73C290 62 293 52 299 46C305 54 306 64 303 73Z" fill="#fffdfc"/><path d="M296 70C295 62 297 56 299.500 52C302 58 302 64 300 70Z" fill="#f2b9cb"/></g></g>
      <g class="p p-horn" data-part="horn"><path d="M303 74L311 78L344 -10Z" fill="url(#u-horn)" stroke="#dcbf8b" stroke-width=".6" stroke-linejoin="round"/>
        <g clip-path="url(#u-hornc)" stroke="#cfa863" stroke-width="1.2" fill="none" opacity=".65" stroke-linecap="round"><path d="M306.700 66Q311 70 314.300 69"/><path d="M311.400 55Q315 59 318.200 58.500"/><path d="M316 43.500Q319.500 47 322.200 47"/><path d="M320.800 32Q324 35.500 326.200 35.500"/><path d="M325.800 20.500Q328.500 23.500 330.400 23.500"/><path d="M331 8Q333.500 10.500 335.300 10.500"/></g></g>
      <g class="p p-mane" data-part="mane"><g class="mane-in" filter="url(#litS)">${mane}${lock([[292, 70], [304, 70], [304, 80], [301, 90]], 3.6, "#ffffff")}${lock([[290, 71], [298, 72], [299, 84], [294, 96]], 3.6, "#f4eefb")}</g></g>
      <g class="meadow">${front}</g>
    </svg>`;
  };

  // a lace valance: scalloped edge with picots, eyelets, little flowers and pearl drops
  const garlandSVG = () => {
    const F = (n) => n.toFixed(1);
    let s = `<svg viewBox="0 0 1200 120" preserveAspectRatio="xMidYMin slice">
      <rect x="-10" y="0" width="1220" height="18" fill="#fffdfd"/>
      <path d="M-10 18H1210" stroke="#ecdcee" stroke-width="1.5"/>`;
    for (let x = 4; x < 1200; x += 14) s += `<circle cx="${x}" cy="9" r="2.6" fill="#f2e8f8"/>`;
    for (let i = 0; i < 20; i++) {
      const x = i * 60, cx = x + 30;
      let picots = "", eyelets = "", petals = "";
      for (let k = 0; k <= 12; k++) {
        const t = k / 12, px = x + 60 * t, py = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 96 + t * t * 18;
        picots += `<circle cx="${F(px)}" cy="${F(py)}" r="3.4"/>`;
        if (k > 1 && k < 11) { const iy = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 80 + t * t * 18; eyelets += `<circle cx="${F(px)}" cy="${F(iy - 4)}" r="1.7"/>`; }
      }
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; petals += `<ellipse cx="${F(cx + Math.cos(a) * 6)}" cy="${F(34 + Math.sin(a) * 6)}" rx="4.6" ry="3" transform="rotate(${F(a * 57.3)} ${F(cx + Math.cos(a) * 6)} ${F(34 + Math.sin(a) * 6)})"/>`; }
      s += `<g class="pen" style="--d:${(-i * .2).toFixed(2)}s">
        <g fill="#fffdfd" stroke="#ecdcee" stroke-width=".9">${picots}</g>
        <path d="M${x} 18Q${cx} 96 ${x + 60} 18Z" fill="#fffdfd" stroke="#ecdcee" stroke-width="1.2"/>
        <path d="M${x + 6} 22Q${cx} 82 ${x + 54} 22" fill="none" stroke="#efe2f3" stroke-width="1" stroke-dasharray="2 2.5"/>
        <g fill="#f2e8f8">${eyelets}</g>
        <g fill="#fff" stroke="#e6d1ea" stroke-width=".9">${petals}</g><circle cx="${cx}" cy="34" r="2.6" fill="#f6dbe8"/>
        <path d="M${cx - 9} 46Q${cx} 52 ${cx + 9} 46" fill="none" stroke="#e6d1ea" stroke-width="1"/>
        <path d="M${x + 60} 18V30" stroke="#ecdcee" stroke-width="1"/><circle cx="${x + 60}" cy="33" r="3.2" fill="#fbf3f7" stroke="#e8d5ea" stroke-width=".8"/><circle cx="${x + 59}" cy="32" r="1" fill="#fff"/>
      </g>`;
    }
    return s + "</svg>";
  };

  /* ---------- sound ---------- */
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, rev = null, nbuf = null, musicBus = null;
  const audio = () => {
    if (ctx) { if (ctx.state !== "running") ctx.resume(); return true; }
    try { ctx = new AC(); } catch (e) { return false; }
    const len = ctx.sampleRate * 2.6, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    rev = ctx.createConvolver(); rev.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = .4; rev.connect(wet).connect(ctx.destination);
    nbuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = nbuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    musicBus = ctx.createGain(); musicBus.gain.value = .0001;
    musicBus.connect(ctx.destination);
    const mw = ctx.createGain(); mw.gain.value = .6; musicBus.connect(mw).connect(rev);
    return true;
  };
  const out = (node, wet, pan) => { if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; node.connect(p); node = p; } node.connect(ctx.destination); if (wet) { const g = ctx.createGain(); g.gain.value = wet; node.connect(g).connect(rev); } };
  const env = (g, t, v, a, d) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d); };
  const noise = (at, dur, o = {}) => {
    const t = ctx.currentTime + at, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = nbuf; f.type = o.type || "bandpass"; f.Q.value = o.q ?? 1;
    f.frequency.setValueAtTime(o.f || 1000, t);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    env(g, t, o.vol ?? .2, Math.min(o.attack ?? .005, dur * .9), dur);
    s.connect(f).connect(g); out(g, o.wet ?? .12, o.pan);
    s.start(t, Math.random() * 1.5, dur + .05);
  };
  const osc = (at, dur, f, o = {}) => {
    const t = ctx.currentTime + at, x = ctx.createOscillator(), g = ctx.createGain();
    x.type = o.type || "sine"; x.frequency.setValueAtTime(f, t);
    if (o.f2) x.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    env(g, t, o.vol ?? .1, o.attack ?? .005, dur);
    x.connect(g); out(g, o.wet ?? .2, o.pan); x.start(t); x.stop(t + dur + .05);
  };
  const bell = (f, at = 0, vol = .06) => { osc(at, 1.8, f, { vol, attack: .004, wet: .5 }); osc(at, .9, f * 2, { vol: vol * .22, attack: .003, wet: .5 }); osc(at, .45, f * 3.01, { vol: vol * .07, wet: .5 }); };
  const S = {
    squish() { noise(0, .3, { type: "lowpass", f: 1500, f2: 240, q: 7, vol: .34, attack: .03, wet: .04 }); osc(0, .22, 220, { f2: 92, vol: .07, wet: 0 }); noise(.06, .14, { f: 650, f2: 280, q: 3, vol: .12, wet: 0 }); },
    land(n = 0) {
      osc(0, .28, 130, { f2: 46, vol: .34, wet: .04 });
      noise(0, .24, { type: "lowpass", f: 1000, f2: 170, q: 5, vol: .34, attack: .012, wet: .04 });
      noise(.03, .2, { f: 560, f2: 210, q: 6, vol: .15, attack: .02, wet: 0 });
      const ring = [659.25, 739.99, 830.61, 987.77, 1108.73, 1318.51][n % 6];
      osc(.01, 1.6, ring, { vol: .045, attack: .004, wet: .45 }); osc(.01, .9, ring * 2.41, { vol: .012, wet: .45 });
      osc(.14, .1, 290, { f2: 720, vol: .09, wet: .12 }); osc(.25, .08, 360, { f2: 840, vol: .06, wet: .12 });
      for (let i = 0; i < 46; i++) { const at = .16 + Math.pow(Math.random(), 1.4) * .9; noise(at, .004 + Math.random() * .01, { f: 2800 + Math.random() * 4200, q: 1.1, vol: (.05 + Math.random() * .09) * (1.2 - at), attack: .001, wet: .05 }); }
    },
    crackle(n, dur, vol) {
      for (let i = 0; i < n; i++) { const at = Math.pow(Math.random(), 1.6) * dur; noise(at, .005 + Math.random() * .02, { f: 2400 + Math.random() * 5600, q: 1.2 + Math.random() * 2, vol: (.08 + Math.random() * .3) * vol * (1 - at / dur * .5), attack: .001, wet: .06 }); }
      noise(0, .06, { type: "lowpass", f: 1100, f2: 400, vol: .18 * vol, wet: .05 });
    },
    // same crackle as the ingredients, a little different each time
    wax() { [() => S.crackle(16, .4, .8), () => S.crackle(26, .55, 1), () => S.shatter()][this.n = ((this.n ?? -1) + 1) % 3](); },
    shatter() {
      this.crackle(40, .9, 1.15);
      osc(0, .18, 160, { f2: 60, vol: .16, wet: 0 });
      for (let i = 0; i < 6; i++) osc(.05 + Math.random() * .4, .12, 3000 + Math.random() * 3000, { vol: .03, wet: .3 });
    },
    crack() {
      noise(0, .1, { type: "lowpass", f: 900, f2: 300, vol: .32, wet: .08 }); osc(0, .16, 150, { f2: 55, vol: .2, wet: 0 });
      for (let i = 0; i < 36; i++) { const at = .03 + Math.pow(Math.random(), 1.7) * 1; noise(at, .006 + Math.random() * .022, { f: 2200 + Math.random() * 5600, q: 1.2 + Math.random() * 2, vol: (.08 + Math.random() * .3) * (1 - at * .55), attack: .001, wet: .06 }); }
    },
    whoosh(d) { noise(0, d, { f: 240, f2: 2200, q: .9, vol: .24, attack: .9, wet: .3 }); noise(.6, d - .6, { f: 600, f2: 3400, q: 1.4, vol: .1, attack: .6, wet: .3 }); [72, 76, 79, 84, 88, 91, 96].forEach((m, i) => bell(mf(m), .4 + i * .32, .05)); },
    glass() {
      // a singing crystal tone with a slow shimmer, then soft sparkles
      const t = ctx.currentTime;
      [[1318.5, .07, 2.6], [2637, .018, 1.6], [3955, .006, .9]].forEach(([f, v, d], i) => {
        const x = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
        x.frequency.value = f; l.frequency.value = 5.2; lg.gain.value = f * .003; l.connect(lg).connect(x.frequency);
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .09); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        x.connect(g); out(g, .55, i ? .2 : -.1); x.start(t); l.start(t); x.stop(t + d + .1); l.stop(t + d + .1);
      });
      [2093, 2637, 3136].forEach((f, i) => osc(.25 + i * .11, .5, f, { vol: .012, wet: .6, pan: (i - 1) * .6 }));
    },
    silk() {
      // slow, soft brushing through silky hair, moving left to right
      [-.6, 0, .6].forEach((p, i) => { noise(i * .34, .48, { f: 2300, f2: 4600, q: .45, vol: .085, attack: .2, wet: .12, pan: p }); noise(i * .34, .48, { type: "lowpass", f: 900, vol: .05, attack: .2, wet: .05, pan: p }); });
    },
    taps() {
      // gentle fingertip taps, then a fluffy rustle
      [0, .12, .21, .36, .45, .6].forEach((a, i) => { const p = i % 2 ? .5 : -.5; noise(a, .045, { type: "lowpass", f: 900, vol: .2, attack: .002, wet: .04, pan: p }); osc(a, .06, 190, { f2: 95, vol: .07, wet: 0, pan: p }); });
      noise(.72, .4, { f: 3000, f2: 5200, q: .6, vol: .06, attack: .15, wet: .1 });
    },
    slime() {
      // a slow slimy squeeze with little bubbles popping
      noise(0, .42, { type: "lowpass", f: 1300, f2: 190, q: 8, vol: .28, attack: .05, wet: .04 });
      noise(.08, .3, { f: 600, f2: 260, q: 7, vol: .1, attack: .04, wet: 0 });
      for (let i = 0; i < 12; i++) { const a = .1 + Math.random() * .55, f = 450 + Math.random() * 650; osc(a, .035, f, { f2: f * 1.8, vol: .045, attack: .002, wet: .06, pan: Math.random() - .5 }); }
    },
    wood() {
      // hollow wooden clip-clop, like coconut shells
      [0, .17, .42, .59].forEach((a, i) => { const p = i % 2 ? .35 : -.35, f = i % 2 ? 620 : 760; osc(a, .08, f, { f2: f * .78, vol: .13, type: "triangle", wet: .12, pan: p }); noise(a, .05, { f: 1900, q: 9, vol: .16, attack: .001, wet: .08, pan: p }); });
    },
    sway() {
      // a silky tail swish
      noise(0, .55, { f: 400, f2: 3800, q: 1, vol: .14, attack: .2, wet: .15, pan: -.4 });
      noise(.12, .5, { f: 1200, f2: 5200, q: .8, vol: .06, attack: .2, wet: .2, pan: .4 });
    },
    brush() { for (let i = 0; i < 3; i++) noise(i * .26, .3, { f: 3200, f2: 6500, q: .8, vol: .17, attack: .13, wet: .08 }); },
    flutter() { for (let i = 0; i < 12; i++) noise(i * .045, .035, { type: "lowpass", f: 1600, vol: .24 - i * .013, attack: .004, wet: .04 }); },
    clop() { [0, .15, .38, .53].forEach((a) => { osc(a, .07, 760, { f2: 380, vol: .2, wet: .05 }); noise(a, .02, { type: "highpass", f: 2500, vol: .12, attack: .001, wet: 0 }); }); },
    swish() { noise(0, .4, { f: 500, f2: 4200, q: 1.3, vol: .22, attack: .12, wet: .1 }); },
    chime() { [88, 91, 96, 100, 103].forEach((m, i) => bell(mf(m), i * .07, .055)); noise(0, .9, { type: "highpass", f: 7000, vol: .03, attack: .2, wet: .4 }); },
    munch() { [0, .22, .44].forEach((a) => { for (let i = 0; i < 9; i++) noise(a + Math.random() * .09, .01 + Math.random() * .02, { f: 1500 + Math.random() * 3000, q: 1.5, vol: .18, attack: .001, wet: 0 }); }); },
    plop() { osc(0, .22, 440, { f2: 110, vol: .26, wet: .1 }); osc(.14, .08, 520, { f2: 900, vol: .08, wet: .1 }); noise(0, .08, { type: "lowpass", f: 700, vol: .12, wet: 0 }); },
    sparkle() { [96, 100, 103, 108].forEach((m, i) => bell(mf(m), .05 + i * .06, .035)); }
  };
  const play = (name, ...a) => { if (audio()) S[name](...a); };

  /* music: Mrs Magic (Strings Version) by Strawberry Guy, from his official YouTube channel */
  const SONG = "r22AG0WKV1M";
  const musicBtn = $("#music"), songBox = $("#song"), songFrame = $("#songFrame");
  let songOn = false;
  const setMusicBtn = () => { musicBtn.textContent = songOn ? "Pause music" : "Play music"; musicBtn.setAttribute("aria-pressed", songOn); };
  const yt = (func, args = []) => { const f = songFrame.querySelector("iframe"); if (f) f.contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*"); };
  const setVol = () => yt("setVolume", [28]);
  const startSong = () => {
    if (songFrame.querySelector("iframe")) return;
    songOn = true;
    songFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${SONG}?autoplay=1&enablejsapi=1&playsinline=1&rel=0&loop=1&playlist=${SONG}" title="Strawberry Guy, Mrs Magic (Strings Version)" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    songBox.hidden = false; setMusicBtn();
    const f = songFrame.querySelector("iframe");
    // keep the song soft: set the volume once the player is ready
    f.addEventListener("load", () => [300, 900, 1800, 3500].forEach((ms) => setTimeout(setVol, ms)));
  };
  const stopSong = () => { songOn = false; songFrame.innerHTML = ""; songBox.hidden = true; setMusicBtn(); };
  musicBtn.addEventListener("click", () => { if (!songFrame.querySelector("iframe")) return startSong(); songOn = !songOn; yt(songOn ? "playVideo" : "pauseVideo"); setMusicBtn(); });

  /* ---------- effects canvas ---------- */
  const fx = $("#fx"), fg = fx.getContext("2d");
  let FW = 0, FH = 0;
  const sizeFx = () => { const d = Math.min(window.devicePixelRatio || 1, 2); FW = innerWidth; FH = innerHeight; fx.width = FW * d; fx.height = FH * d; fg.setTransform(d, 0, 0, d, 0, 0); };

  const tornado = (done) => {
    sizeFx();
    startSong();
    const r = bowlEl.getBoundingClientRect(), cx = r.left + r.width / 2, base = r.top + r.height * .43;
    const h = Math.min(base - 30, FH * .75), r0 = r.width * .13, r1 = Math.min(FW * .3, 250);
    const parts = Array.from({ length: 80 }, () => ({ a: Math.random() * 6.28, k: Math.random(), s: .04 + Math.random() * .08, z: 1.5 + Math.random() * 3.5, c: Math.random() < .3 ? "#ffffff" : ING[Math.floor(Math.random() * ING.length)].color }));
    const T0 = performance.now(), DUR = still ? 500 : 3000;
    bowlEl.classList.add("spin");
    const step = (now) => {
      const t = Math.min(1, (now - T0) / DUR), time = now / 1000;
      fg.clearRect(0, 0, FW, FH);
      const grow = 1 - Math.pow(1 - Math.min(1, t / .35), 3), fade = t > .85 ? 1 - (t - .85) / .15 : 1, H = h * grow;
      const wobAt = (k) => Math.sin(time * 4 + k * 5) * 18 * k + Math.sin(time * 2.3) * 8 * k;
      const rxAt = (k) => r0 + (r1 - r0) * Math.pow(k, 1.35);
      fg.lineCap = "round"; fg.shadowColor = "rgba(255,255,255,.8)"; fg.shadowBlur = 10;
      for (let j = 0; j < 30; j++) {
        const k = j / 29, y = base - k * H, rx = rxAt(k);
        fg.globalAlpha = .8 * fade; fg.lineWidth = 4 + k * 6;
        fg.strokeStyle = `hsl(${(k * 300 + time * 260) % 360} 92% 74%)`;
        fg.beginPath(); fg.ellipse(cx + wobAt(k), y, rx, rx * .2, 0, 0, Math.PI * 2); fg.stroke();
      }
      parts.forEach((p) => {
        p.a += p.s * (1 + t * 2.5);
        const rx = rxAt(p.k) * 1.05, x = cx + wobAt(p.k) + Math.cos(p.a) * rx, y = base - p.k * H + Math.sin(p.a) * rx * .2;
        fg.globalAlpha = fade; fg.fillStyle = p.c; fg.beginPath(); fg.arc(x, y, p.z, 0, 6.28); fg.fill();
      });
      fg.globalAlpha = 1;
      if (t < 1) requestAnimationFrame(step);
      else { fg.clearRect(0, 0, FW, FH); bowlEl.classList.remove("spin"); done(); }
    };
    requestAnimationFrame(step);
  };

  const confetti = () => {
    if (still) return;
    sizeFx();
    const cols = ["#ffb3cf", "#ffd98a", "#a6e6c8", "#a6d6ff", "#cdb7ff", "#ffffff"];
    const P = Array.from({ length: 170 }, () => ({ x: Math.random() * FW, y: -20 - Math.random() * FH * .6, vx: (Math.random() - .5) * 1.6, vy: 1.8 + Math.random() * 2.6, r: Math.random() * 6.28, vr: (Math.random() - .5) * .2, w: 6 + Math.random() * 7, h: 9 + Math.random() * 8, c: cols[Math.floor(Math.random() * cols.length)], dot: Math.random() < .3, ph: Math.random() * 6 }));
    const T0 = performance.now();
    const step = (now) => {
      const age = (now - T0) / 1000;
      fg.clearRect(0, 0, FW, FH);
      let alive = 0;
      P.forEach((p) => {
        p.x += p.vx + Math.sin(age * 3 + p.ph) * .6; p.y += p.vy; p.r += p.vr;
        if (p.y > FH + 20) return;
        alive++;
        fg.save(); fg.translate(p.x, p.y); fg.rotate(p.r); fg.fillStyle = p.c; fg.globalAlpha = Math.max(0, 1 - Math.max(0, age - 4) / 1.5);
        if (p.dot) { fg.beginPath(); fg.arc(0, 0, p.w / 2, 0, 6.28); fg.fill(); } else fg.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)) + 2);
        fg.restore();
      });
      if (alive && age < 5.5) requestAnimationFrame(step); else fg.clearRect(0, 0, FW, FH);
    };
    requestAnimationFrame(step);
  };

  /* ---------- build the kitchen ---------- */
  const stage = $("#stage"), bowlEl = $("#bowl"), countEl = $("#count"), captionEl = $("#caption"), howEl = $("#how");
  const garland = $("#garland");
  bowlEl.innerHTML = BOWL;
  garland.innerHTML = garlandSVG();
  const mixEl = () => document.getElementById("mix");
  const setCount = () => {
    countEl.textContent = `${added} of ${ING.length} added`;
    $("#barFill").style.width = (added / ING.length * 100) + "%";
    document.getElementById("swirl").setAttribute("opacity", (added / ING.length * .95).toFixed(2));
  };
  let added = 0, state = "mixing";

  const makeShelf = (el, list, offset) => {
    el.innerHTML = list.map((g, i) => `<li><button type="button" class="ing" data-i="${i + offset}" style="--d:${(-(i + offset) * .6).toFixed(1)}s" aria-label="${g.amt} ${g.name}. Press Enter to crack the wax, and keep pressing to add it to the bowl.">${shapeSVG(g, i + offset)}<span class="lbl"><span class="amt">${g.amt}</span><span class="nm">${g.name}</span></span></button></li>`).join("");
  };
  const buildShelves = () => { makeShelf($("#shelfL"), ING.slice(0, 3), 0); makeShelf($("#shelfR"), ING.slice(3), 3); wire(); };

  const squish = (btn) => { btn.classList.remove("squish"); void btn.offsetWidth; btn.classList.add("squish"); };
  const overBowl = (x, y) => { const r = bowlEl.getBoundingClientRect(); return x > r.left - 20 && x < r.right + 20 && y > r.top - 30 && y < r.bottom + 10; };

  const addToBowl = (btn) => {
    if (btn.disabled || state !== "mixing") return;
    const g = ING[+btn.dataset.i];
    btn.disabled = true;
    const br = btn.getBoundingClientRect(), r = bowlEl.getBoundingClientRect();
    const cur = btn.style.transform.match(/translate\(([-\d.]+)px, ?([-\d.]+)px\)/);
    const ox = cur ? +cur[1] : 0, oy = cur ? +cur[2] : 0;
    const dx = r.left + r.width / 2 - (br.left + br.width / 2) + ox, dy = r.top + r.height * .4 - (br.top + br.height / 2) + oy;
    btn.classList.remove("dragging", "back");
    btn.classList.add("fall");
    btn.style.transform = `translate(${dx}px,${dy}px) scale(.25)`;
    setTimeout(() => {
      btn.closest("li").classList.add("done");
      btn.style.visibility = "hidden";
      play("land", added);
      bowlEl.classList.remove("wobble"); void bowlEl.offsetWidth; bowlEl.classList.add("wobble");
      mixEl().insertAdjacentHTML("beforeend", `<ellipse class="ripple" cx="150" cy="94" rx="30" ry="6" fill="none" stroke="#fff" stroke-width="2.5"/>`);
      const rp = mixEl().lastElementChild; setTimeout(() => rp.remove(), 900);
      added++;
      setCount();
      captionEl.innerHTML = `<b>${g.name}.</b> ${g.line}`;
      if (added === ING.length) {
        state = "spinning";
        howEl.textContent = "Everything is in. Stand back!";
        setTimeout(() => tornado(reveal), 900);
      }
    }, 480);
  };

  const flakes = (btn, x, y, n) => {
    const li = btn.closest("li"), r = li.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const f = document.createElement("span"), a = Math.random() * 6.28, d = 40 + Math.random() * 60;
      const pts = Array.from({ length: 4 }, () => `${Math.round(Math.random() * 100)}% ${Math.round(Math.random() * 100)}%`).join(",");
      f.className = "flake";
      f.style.cssText = `left:${x - r.left}px;top:${y - r.top}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d * .6 + 40}px;--r:${Math.round((Math.random() - .5) * 400)}deg;width:${6 + Math.random() * 9}px;height:${6 + Math.random() * 9}px;clip-path:polygon(${pts})`;
      li.appendChild(f); setTimeout(() => f.remove(), 950);
    }
  };
  const crackWax = (btn, x, y) => {
    const lvl = +(btn.dataset.crack || 0);
    if (lvl >= 3) { play("squish"); return; }
    btn.dataset.crack = lvl + 1;
    if (lvl === 0) play("crackle", 16, .4, .8);
    if (lvl === 1) { play("crackle", 26, .55, 1); flakes(btn, x, y, 6); }
    if (lvl === 2) { play("shatter"); flakes(btn, x, y, 16); }
  };
  let drag = null;
  const wire = () => {
    document.querySelectorAll(".ing").forEach((btn) => {
      btn.addEventListener("pointerdown", (e) => {
        if (btn.disabled || state !== "mixing" || (e.button && e.button !== 0)) return;
        audio();
        btn.setPointerCapture(e.pointerId);
        squish(btn); crackWax(btn, e.clientX, e.clientY);
        btn.classList.remove("back");
        drag = { btn, id: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false };
      });
      btn.addEventListener("pointermove", (e) => {
        if (!drag || drag.btn !== btn || e.pointerId !== drag.id) return;
        const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
        if (!drag.moved && Math.hypot(dx, dy) > 8) { drag.moved = true; btn.classList.add("dragging"); }
        if (drag.moved) {
          btn.style.transform = `translate(${dx}px,${dy}px) rotate(${Math.max(-12, Math.min(12, dx * .04))}deg)`;
          bowlEl.classList.toggle("hover", overBowl(e.clientX, e.clientY));
        }
      });
      const end = (e) => {
        if (!drag || drag.btn !== btn || e.pointerId !== drag.id) return;
        const d = drag; drag = null;
        bowlEl.classList.remove("hover");
        if (d.moved && e.type === "pointerup" && overBowl(e.clientX, e.clientY)) addToBowl(btn);
        else if (d.moved) { btn.classList.remove("dragging"); btn.classList.add("back"); btn.style.transform = ""; }
      };
      btn.addEventListener("pointerup", end);
      btn.addEventListener("pointercancel", end);
      // keyboard: Enter or Space adds it to the bowl
      btn.addEventListener("click", (e) => {
        if (e.detail !== 0) return;
        audio(); squish(btn);
        const r = btn.getBoundingClientRect();
        crackWax(btn, r.left + r.width / 2, r.top + r.height / 3);
        if (+btn.dataset.crack >= 3) setTimeout(() => addToBowl(btn), 400);
      });
    });
  };

  /* ---------- the reveal ---------- */
  const uniSec = $("#unicorn"), uniFloat = $("#uniFloat"), factEl = $("#fact");
  let facts = shuffle(FACTS), fi = 0, busy = false, flash = $("#flash");

  const reveal = () => {
    flash.classList.remove("on"); void flash.offsetWidth; flash.classList.add("on");
    setTimeout(() => {
      state = "unicorn";
      stage.classList.add("reveal");
      uniFloat.innerHTML = unicornSVG();
      uniSec.hidden = false;
      uniSec.classList.remove("pop"); void uniSec.offsetWidth; uniSec.classList.add("pop");
      howEl.textContent = "Ta da! Here is the unicorn.";
      garland.style.top = document.querySelector(".top").offsetHeight + "px";
      garland.classList.add("down");
      document.body.classList.add("party");
      confetti();
      play("sparkle");
      uniFloat.querySelector(".uni").addEventListener("click", (e) => {
        const g = e.target.closest("[data-part]");
        if (g) poke(g.dataset.part, e.clientX, e.clientY);
      });
    }, 320);
  };

  const PARTS = { horn: ["Horn", "glass"], mane: ["Mane", "silk"], ears: ["Ears", "taps"], body: ["Body", "wax"], hooves: ["Hooves", "wood"], tail: ["Tail", "sway"] };
  const burst = (x, y, n = 12) => {
    const r = uniSec.getBoundingClientRect(), cols = ["#ffd96b", "#ff9fc0", "#a6d6ff", "#b9f0d6", "#d6c4ff", "#fff"];
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span"), a = Math.random() * 6.28, d = 30 + Math.random() * 50;
      s.className = "spark";
      s.style.cssText = `left:${x - r.left}px;top:${y - r.top}px;--c:${cols[i % cols.length]};--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px`;
      uniSec.appendChild(s); setTimeout(() => s.remove(), 900);
    }
  };
  const poke = (part, x, y) => {
    const [label, snd] = PARTS[part];
    play(snd);
    uniSec.classList.remove("poke-" + part); void uniSec.offsetWidth; uniSec.classList.add("poke-" + part);
    setTimeout(() => uniSec.classList.remove("poke-" + part), 800);
    burst(x, y, part === "horn" ? 16 : 9);
    const r = uniSec.getBoundingClientRect(), t = document.createElement("span");
    t.className = "tag"; t.textContent = label; t.style.left = x - r.left + "px"; t.style.top = y - r.top + "px";
    uniSec.appendChild(t); setTimeout(() => t.remove(), 1000);
  };
  document.querySelectorAll(".chip").forEach((c) => c.addEventListener("click", () => {
    const g = uniFloat.querySelector(`[data-part="${c.dataset.part}"]`);
    if (!g) return;
    const r = g.getBoundingClientRect();
    poke(c.dataset.part, r.left + r.width / 2, r.top + r.height / 2);
  }));

  $("#feed").addEventListener("click", () => {
    if (busy || state !== "unicorn") return;
    busy = true;
    play("munch");
    uniSec.classList.add("munch");
    setTimeout(() => {
      uniSec.classList.remove("munch");
      play("plop");
      const ur = uniSec.getBoundingClientRect(), svg = uniFloat.querySelector(".uni").getBoundingClientRect();
      const p = document.createElement("div");
      p.className = "poop"; p.innerHTML = POOP;
      p.style.left = (6 + Math.random() * 16) + "%";
      p.style.top = (svg.bottom - ur.top - svg.height * .06) + "px";
      p.style.setProperty("--h", (svg.height * .16) + "px");
      uniSec.appendChild(p);
      const all = uniSec.querySelectorAll(".poop:not(.gone)");
      if (all.length > 5) { all[0].classList.add("gone"); setTimeout(() => all[0].remove(), 400); }
      setTimeout(() => {
        const pr = p.getBoundingClientRect();
        burst(pr.left + pr.width / 2, pr.top + pr.height / 2, 14);
        play("sparkle");
        if (fi >= facts.length) { facts = shuffle(FACTS); fi = 0; }
        $("#factN").textContent = `Fun fact ${fi + 1} of ${facts.length}`;
        $("#factT").textContent = facts[fi++];
        factEl.hidden = false;
        factEl.classList.remove("show"); void factEl.offsetWidth; factEl.classList.add("show");
        busy = false;
      }, 700);
    }, 750);
  });

  $("#again").addEventListener("click", () => {
    stopSong();
    state = "mixing"; added = 0; busy = false;
    stage.classList.remove("reveal");
    uniSec.hidden = true; factEl.hidden = true;
    uniSec.querySelectorAll(".poop").forEach((p) => p.remove());
    garland.classList.remove("down");
    document.body.classList.remove("party");
    mixEl().innerHTML = "";
    setCount();
    captionEl.textContent = "";
    howEl.textContent = "Press an ingredient to crack its wax layer and squish it, then drag it into the bowl.";
    buildShelves();
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  });

  $("#sparkles").innerHTML = [[9, 14, 26], [18, 9, 12], [6, 34, 14], [23, 36, 12], [30, 66, 24], [7, 82, 14], [43, 28, 14], [61, 27, 20], [67, 64, 20], [81, 12, 16], [91, 20, 28], [93, 32, 16], [92, 84, 20], [95, 72, 10]]
    .map(([x, y, z], i) => `<svg viewBox="-10 -10 20 20" style="left:${x}%;top:${y}%;width:${z}px;--d:${-i * .37}s">${sparkle4(0, 0, 9)}</svg>`).join("");
  buildShelves();
  setCount();
})();

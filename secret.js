/* What makes me me: squish the ingredients, mix them, meet the unicorn. */
(() => {
  const $ = (s) => document.querySelector(s);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- the recipe ---------- */
  const ING = [
    { amt: "A cup of", name: "Curiosity", color: "#ffd66b", shape: "star", line: "I love learning new tools and ideas, and I learn best by building something with them." },
    { amt: "A spoon of", name: "Empathy", color: "#ffa6c0", shape: "heart", line: "Growing up with deaf parents taught me patience and to see things from another person's point of view." },
    { amt: "A pinch of", name: "Wanderlust", color: "#a6d6ff", shape: "cloud", line: "I have visited 21 countries so far." },
    { amt: "A scoop of", name: "Problem solving", color: "#a4e8c9", shape: "puzzle", line: "I like starting from a real problem, often a personal one, and building something that helps." },
    { amt: "A dash of", name: "Business sense", color: "#ffc39a", shape: "coin", line: "My minor in Business helps me think about who a tool is for and whether it is worth building." },
    { amt: "A sprinkle of", name: "Creativity", color: "#cfb9ff", shape: "flower", line: "Crochet flowers, vlogging and design work keep my creative side busy." }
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
  const shapeBody = (g, c) => {
    switch (g.shape) {
      case "star": return `<polygon points="${starPts()}" fill="${c}" stroke="${c}" stroke-width="12" stroke-linejoin="round"/>`;
      case "heart": return `<path d="M50 88C20 68 7 50 7 33C7 19 18 9 31 9c8 0 15 4 19 11c4-7 11-11 19-11c13 0 24 10 24 24c0 17-13 35-43 55z" fill="${c}"/>`;
      case "cloud": return `<path d="M28 78C15 78 5 69 5 57C5 47 12 39 22 38C24 24 36 15 50 15C64 15 74 24 77 36C88 37 96 46 96 57C96 69 87 78 76 78Z" fill="${c}"/>`;
      case "puzzle": return `<path d="M14 36H32C29 33 28 30 28 27C28 19 36 13 46 13S64 19 64 27C64 30 63 33 60 36H78V51C81 49 83 48 86 48C93 48 98 55 98 64S93 80 86 80C83 80 81 79 78 77V92H14Z" fill="${c}" stroke="${c}" stroke-width="8" stroke-linejoin="round"/>`;
      case "coin": return `<circle cx="50" cy="52" r="40" fill="${c}"/>`;
      default: {
        let p = "";
        for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; p += `<circle cx="${(50 + 26 * Math.cos(a)).toFixed(1)}" cy="${(52 + 26 * Math.sin(a)).toFixed(1)}" r="18" fill="${c}"/>`; }
        return p + `<circle cx="50" cy="52" r="17" fill="${c}"/>`;
      }
    }
  };
  const FACE = { star: [50, 58, .9, 38, 36], heart: [50, 44, 1, 28, 24], cloud: [50, 56, 1, 40, 28], puzzle: [46, 64, 1, 30, 44], coin: [50, 54, 1, 34, 32], flower: [50, 52, .62, 34, 24] };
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
    const [fx, fy, fs, gx, gy] = FACE[g.shape], id = "wax" + idx;
    let extra = "";
    if (g.shape === "coin") extra = `<circle cx="50" cy="52" r="31" fill="none" stroke="#e99a5c" stroke-width="3" opacity=".55"/>`;
    if (g.shape === "flower") {
      extra = `<circle cx="50" cy="52" r="17" fill="#fff0a3"/>`;
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; extra += `<circle cx="${(50 + 26 * Math.cos(a)).toFixed(1)}" cy="${(52 + 26 * Math.sin(a)).toFixed(1)}" r="11" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 3" opacity=".75"/>`; }
    }
    const ox = fx + (Math.random() - .5) * 16, oy = fy - 14 + (Math.random() - .5) * 10;
    const sheen = `<path d="M${gx - 14} ${gy + 10}Q${gx - 10} ${gy - 8} ${gx + 10} ${gy - 12}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".95"/><circle cx="${gx + 18}" cy="${gy - 12}" r="2.6" fill="#fff"/>`;
    return `<svg viewBox="-6 -6 112 112" aria-hidden="true"><defs><clipPath id="${id}">${shapeBody(g, "#000")}</clipPath></defs>
      <g filter="url(#clay)">${shapeBody(g, g.color)}</g>${extra}${face(fx, fy, fs)}
      <g class="wax" clip-path="url(#${id})"><g opacity=".34">${shapeBody(g, "#ffffff")}</g>${sheen}</g>
      <g class="cracks" clip-path="url(#${id})" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <g class="st st1">${crackSet(ox, oy, 4, 34, Math.random() * 6)}</g>
        <g class="st st2">${crackSet(ox + 10, oy + 14, 5, 40, Math.random() * 6)}</g>
        <g class="st st3">${crackSet(fx - 12, fy + 6, 6, 46, Math.random() * 6)}</g>
      </g></svg>`;
  };

  const BOWL = (() => {
    let lace = "";
    for (let x = 26; x <= 274; x += 12) { const u = (x - 150) / 132; lace += `<circle cx="${x}" cy="${(88 + 24 * Math.sqrt(Math.max(0, 1 - u * u)) + 4).toFixed(1)}" r="4.2"/>`; }
    return `<svg viewBox="0 0 300 215" aria-label="Mixing bowl" role="img">
      <defs><clipPath id="bowlIn"><ellipse cx="150" cy="90" rx="116" ry="17"/></clipPath>
      <linearGradient id="bowlG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde4ef"/><stop offset="1" stop-color="#f4c9dc"/></linearGradient></defs>
      <ellipse cx="150" cy="204" rx="108" ry="9" fill="rgba(110,70,150,.13)"/>
      <g filter="url(#clay)">
        <path d="M18 88h264c0 66-58 112-132 112S18 154 18 88z" fill="url(#bowlG)"/>
        <ellipse cx="150" cy="88" rx="132" ry="24" fill="#fff0f6"/>
        <ellipse cx="150" cy="90" rx="116" ry="17" fill="#e7b3cb"/>
      </g>
      <g id="mix" clip-path="url(#bowlIn)"></g>
      <g fill="#fff" opacity=".9">${lace}</g>
      ${gloss(80, 128, 22, 8)}
      ${face(150, 150, 1.25, "#6b3f6e")}
    </svg>`;
  })();

  const POOP = `<svg viewBox="0 0 100 92" aria-hidden="true"><g filter="url(#claySoft)">
      <path d="M8 80c0-12 15-18 42-18s42 6 42 18c0 6-19 9-42 9S8 86 8 80z" fill="#ffb3c8"/>
      <path d="M18 62c0-10 13-15 32-15s32 5 32 15c0 5-14 8-32 8s-32-3-32-8z" fill="#ffe08a"/>
      <path d="M28 46c0-8 10-12 22-12s22 4 22 12c0 4-10 6-22 6s-22-2-22-6z" fill="#a6e6c8"/>
      <path d="M44 35c-2-9 5-18 16-18c-2 6-5 11-9 15z" fill="#b9d6ff"/>
    </g>${face(50, 76, .8)}<g fill="#fff"><circle cx="30" cy="58" r="1.6"/><circle cx="66" cy="42" r="1.4"/><circle cx="72" cy="74" r="1.5"/></g></svg>`;

  /* the unicorn: a soft, painterly white unicorn resting in a flower meadow, drawn in parts */
  const unicornSVG = () => {
    const P = (n) => n.toFixed(1), R = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
    const BODY = "M92 212C80 196 84 168 104 158C124 148 150 150 172 150C204 148 234 144 254 150C274 156 288 172 288 192C288 206 278 214 264 216C220 222 150 224 108 221C100 219 95 216 92 212Z";
    const NECK = "M234 154C244 126 262 102 286 84L306 92C309 118 301 156 289 190C270 184 248 170 234 154Z";
    const HEAD = "M283 88C287 77 297 70 308 73C322 81 334 96 341 108C344 115 339 121 331 120C320 118 311 112 302 104C294 99 286 95 283 88Z";
    // short paint strokes inside a shape, for an oil painted look
    const strokes = (n, x0, x1, y0, y1, cols, ang, w) => {
      let o = "";
      for (let i = 0; i < n; i++) {
        const x = R(x0, x1), y = R(y0, y1), l = R(7, 18), a = ang + R(-.35, .35);
        o += `<path d="M${P(x)} ${P(y)}q${P(Math.cos(a) * l / 2)} ${P(Math.sin(a) * l / 2 - 2)} ${P(Math.cos(a) * l)} ${P(Math.sin(a) * l)}" stroke="${pick(cols)}" stroke-width="${P(R(w * .6, w * 1.3))}" opacity="${P(R(.35, .85))}"/>`;
      }
      return o;
    };
    const light = ["#ffffff", "#fefcff", "#fbf8ff", "#fdf9f3"], shade = ["#e6e0ef", "#ddd6ea", "#ebe5f1", "#e9e2e6"];
    let tail = "", mane = "", flowers = "", grass = "";
    for (let i = 0; i < 12; i++) {
      const y = 184 + i * 1.6;
      tail += `<path d="M94 ${P(y)}C70 ${P(y + 8)} 66 ${P(214 + i)} 48 ${P(220 + i * .6)}S${P(14 + i)} ${P(226 + i * .9)} ${P(4 + i * 2.5)} ${P(214 + i * 1.8)}" stroke="${pick(["#ffffff", "#fbf6ff", "#f6eefc", "#fdeef5", "#eef3ff"])}" stroke-width="${P(R(2.5, 5))}"/>`;
    }
    const crest = (t) => { const m = 1 - t; return [m * m * m * 288 + 3 * m * m * t * 266 + 3 * m * t * t * 248 + t * t * t * 236, m * m * m * 82 + 3 * m * m * t * 96 + 3 * m * t * t * 122 + t * t * t * 152]; };
    for (let i = 0; i < 22; i++) {
      const [x, y] = crest(i / 21);
      mane += `<path d="M${P(x + 3)} ${P(y)}C${P(x - 10)} ${P(y + 6)} ${P(x - 2)} ${P(y + 18)} ${P(x - 14 + R(-3, 3))} ${P(y + 30 + R(0, 10))}" stroke="${pick(["#ffffff", "#ffffff", "#fdf8fb", "#f8f4ff", "#fff9f2"])}" stroke-width="${P(R(2.4, 4.4))}"/>`;
    }
    for (let i = 0; i < 70; i++) {
      const x = R(-8, 410), y = R(206, 262);
      grass += `<path d="M${P(x)} ${P(y)}q${P(R(-3, 3))} ${P(-R(6, 14))} ${P(R(-4, 4))} ${P(-R(10, 20))}" stroke="${pick(["#a9cf9b", "#94c38c", "#bcdcae", "#cfe6bf"])}" stroke-width="${P(R(1.5, 3))}" opacity=".8"/>`;
    }
    for (let i = 0; i < 46; i++) {
      const x = R(-6, 408), y = i < 30 ? R(232, 268) : R(212, 232), c = pick(["#f6a9ca", "#d4b0f5", "#a9cdf6", "#ffc7a1", "#f7b9e0", "#fff0a8"]), r = R(2.6, 5.2);
      if (y < 232 && x > 80 && x < 300) continue;
      let p = "";
      for (let k = 0; k < 5; k++) { const a = k * 1.2566 + R(-.2, .2); p += `<ellipse cx="${P(x + Math.cos(a) * r)}" cy="${P(y + Math.sin(a) * r * .8)}" rx="${P(r * .8)}" ry="${P(r * .55)}" transform="rotate(${P(a * 57.3)} ${P(x + Math.cos(a) * r)} ${P(y + Math.sin(a) * r * .8)})" fill="${c}" opacity=".9"/>`; }
      flowers += `<g>${p}<circle cx="${P(x)}" cy="${P(y)}" r="${P(r * .4)}" fill="#fff6c9"/></g>`;
    }
    return `<svg class="uni" viewBox="0 -24 410 296" role="img" aria-label="A white unicorn resting in a flower meadow">
      <defs>
        <filter id="paint" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
        <linearGradient id="u-coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f8f3ff"/><stop offset="1" stop-color="#e6dcf5"/></linearGradient>
        <linearGradient id="u-horn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fbf2e2"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#fff9ee"/></linearGradient>
        <clipPath id="u-skin"><path d="${BODY}"/><path d="${NECK}"/><path d="${HEAD}"/></clipPath>
      </defs>
      <g filter="url(#paint)">
        <ellipse cx="200" cy="232" rx="190" ry="30" fill="#cfe6c3" opacity=".8" filter="url(#soft)"/>
        <g fill="none" stroke-linecap="round">${grass}</g>
        <ellipse cx="190" cy="222" rx="118" ry="13" fill="#7f9b7a" opacity=".3" filter="url(#soft)"/>
        <g class="p p-tail" data-part="tail"><g class="tail-in" fill="none" stroke-linecap="round">${tail}</g></g>
        <g class="p p-legs" data-part="hooves">
          <path d="M248 206C258 216 270 222 286 222" fill="none" stroke="#e4def0" stroke-width="10" stroke-linecap="round"/>
          <ellipse cx="290" cy="222" rx="6.5" ry="4.6" fill="#e6d3c6"/>
          <path d="M126 206C136 218 156 224 186 224" fill="none" stroke="#efeaf7" stroke-width="13" stroke-linecap="round"/>
          <path d="M184 224L196 224" stroke="#efeaf7" stroke-width="8" stroke-linecap="round"/>
          <ellipse cx="202" cy="223" rx="7" ry="5" fill="#ecd8ca"/>
          <path d="M264 198C278 204 292 208 306 210" fill="none" stroke="#fbf9fe" stroke-width="13" stroke-linecap="round"/>
          <path d="M304 210C316 212 326 213 336 213" fill="none" stroke="#fbf9fe" stroke-width="8" stroke-linecap="round"/>
          <ellipse cx="306" cy="210" rx="7.5" ry="6.5" fill="#fbf9fe"/>
          <ellipse cx="341" cy="213" rx="7" ry="5" fill="#efdccd"/>
        </g>
        <g class="p p-body" data-part="body">
          <path d="${BODY}" fill="url(#u-coat)"/><path d="${NECK}" fill="url(#u-coat)"/><path d="${HEAD}" fill="#fefcff"/>
          <g clip-path="url(#u-skin)" fill="none" stroke-linecap="round">
            ${strokes(130, 90, 286, 146, 214, light, 0, 4)}
            ${strokes(50, 96, 284, 198, 222, shade, .1, 4)}
            ${strokes(40, 238, 308, 84, 188, light, -1.05, 3.5)}${strokes(14, 286, 306, 120, 186, shade, -1.2, 3)}
            ${strokes(18, 286, 340, 76, 118, light, .75, 3)}
            ${strokes(10, 300, 332, 106, 120, shade, .5, 3)}
            <ellipse cx="126" cy="176" rx="30" ry="24" fill="#fff" opacity=".8" filter="url(#soft)"/><path d="M150 214C140 196 140 176 120 166" fill="none" stroke="#d9d1e8" stroke-width="3" opacity=".7" filter="url(#soft)"/>
            <ellipse cx="200" cy="216" rx="90" ry="10" fill="#cbbde6" opacity=".55" filter="url(#soft)"/>
          </g>
          <ellipse cx="315" cy="90" rx="9" ry="5" fill="#e9a6c8" opacity=".3"/>
          <path d="M309 92C313 88 319 88 322 92C318 95 313 95 309 92Z" fill="#3b2d5c"/><circle cx="318" cy="91" r="1" fill="#fff"/>
          <ellipse cx="326" cy="106" rx="6" ry="3.5" fill="#f4a6c4" opacity=".28"/>
          <path d="M334 112C337 111 339 113 338 115" fill="none" stroke="#b9acd0" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <g class="p p-ears" data-part="ears"><g class="ears-in"><path d="M287 82L283 60L296 77Z" fill="#f4f0fa"/><path d="M296 78L299 56L308 76Z" fill="#fff"/><path d="M298 74L299 62L304 74Z" fill="#f5c4d9"/></g></g>
        <g class="p p-horn" data-part="horn"><path d="M297 76L307 77L320 -6Z" fill="url(#u-horn)" stroke="#eadfcf" stroke-width=".8" stroke-linejoin="round"/>
          <g stroke="#e3d6c2" stroke-width="1" fill="none" opacity=".8"><path d="M299 66L307 68"/><path d="M301 54L309 56"/><path d="M303 42L310 44"/><path d="M306 30L312 32"/><path d="M308 18L313 20"/><path d="M311 6L315 8"/></g></g>
        <g class="p p-mane" data-part="mane"><g class="mane-in" fill="none" stroke-linecap="round">${mane}<path d="M291 78C299 82 301 90 309 92M294 76C301 84 297 88 305 96" stroke="#fff" stroke-width="3.5"/></g></g>
        <g>${flowers}</g>
      </g>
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
  let added = 0, state = "mixing";

  const makeShelf = (el, list, offset) => {
    el.innerHTML = list.map((g, i) => `<li><button type="button" class="ing" data-i="${i + offset}" style="--d:${(-(i + offset) * .6).toFixed(1)}s" aria-label="${g.amt} ${g.name}. Press Enter to crack the wax, and keep pressing to add it to the bowl.">${shapeSVG(g, i + offset)}<span class="amt">${g.amt}</span><span class="nm">${g.name}</span></button></li>`).join("");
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
      const x = 60 + Math.random() * 180, rx = 20 + Math.random() * 16;
      mixEl().insertAdjacentHTML("beforeend", `<ellipse class="blob" cx="${x.toFixed(0)}" cy="${(86 + Math.random() * 8).toFixed(0)}" rx="${rx.toFixed(0)}" ry="${(8 + Math.random() * 5).toFixed(0)}" fill="${g.color}"/>`);
      added++;
      countEl.textContent = `${added} of ${ING.length} added`;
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

  const PARTS = { horn: ["Horn", "glass"], mane: ["Mane", "silk"], ears: ["Ears", "taps"], body: ["Body", "slime"], hooves: ["Hooves", "wood"], tail: ["Tail", "sway"] };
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
    countEl.textContent = `0 of ${ING.length} added`;
    captionEl.textContent = "";
    howEl.textContent = "Press an ingredient to crack its wax coat, then drag it into the bowl.";
    buildShelves();
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  });

  buildShelves();
})();

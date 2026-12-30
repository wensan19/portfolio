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
  const shapeSVG = (g) => {
    const c = g.color;
    let body = "", f = "";
    switch (g.shape) {
      case "star": body = `<polygon points="${starPts()}" fill="${c}" stroke="${c}" stroke-width="12" stroke-linejoin="round"/>`; f = face(50, 58, .9) + gloss(38, 36, 7, 4); break;
      case "heart": body = `<path d="M50 88C20 68 7 50 7 33C7 19 18 9 31 9c8 0 15 4 19 11c4-7 11-11 19-11c13 0 24 10 24 24c0 17-13 35-43 55z" fill="${c}"/>`; f = face(50, 44) + gloss(28, 24, 9, 5); break;
      case "cloud": body = `<path d="M28 78C15 78 5 69 5 57C5 47 12 39 22 38C24 24 36 15 50 15C64 15 74 24 77 36C88 37 96 46 96 57C96 69 87 78 76 78Z" fill="${c}"/>`; f = face(50, 56) + gloss(40, 28, 9, 5); break;
      case "puzzle": body = `<path d="M14 36H32C29 33 28 30 28 27C28 19 36 13 46 13S64 19 64 27C64 30 63 33 60 36H78V51C81 49 83 48 86 48C93 48 98 55 98 64S93 80 86 80C83 80 81 79 78 77V92H14Z" fill="${c}" stroke="${c}" stroke-width="8" stroke-linejoin="round"/>`; f = face(46, 64) + gloss(30, 44, 8, 4); break;
      case "coin": body = `<circle cx="50" cy="52" r="40" fill="${c}"/><circle cx="50" cy="52" r="31" fill="none" stroke="#e99a5c" stroke-width="3" opacity=".55"/>`; f = face(50, 54) + gloss(34, 32, 9, 5); break;
      case "flower": {
        let p = "";
        for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; p += `<circle cx="${(50 + 26 * Math.cos(a)).toFixed(1)}" cy="${(52 + 26 * Math.sin(a)).toFixed(1)}" r="18" fill="${c}"/>`; }
        body = p + `<circle cx="50" cy="52" r="17" fill="#fff0a3"/>`;
        let st = "";
        for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; st += `<circle cx="${(50 + 26 * Math.cos(a)).toFixed(1)}" cy="${(52 + 26 * Math.sin(a)).toFixed(1)}" r="11" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 3" opacity=".75"/>`; }
        f = st + face(50, 52, .62) + gloss(34, 24, 6, 3);
      }
    }
    return `<svg viewBox="-6 -6 112 112" aria-hidden="true"><g filter="url(#clay)">${body}</g>${f}</svg>`;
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

  /* the unicorn, drawn in parts so each one can be touched */
  const unicornSVG = () => {
    const fan = (n, x, y, a0, a1, len, w, cls, x2 = x, y2 = y) => {
      let s = "";
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1), a = a0 + (a1 - a0) * k, rx = x + (x2 - x) * k, ry = y + (y2 - y) * k;
        const L = len * (.55 + .45 * Math.sin(Math.PI * (.2 + .75 * k)));
        const at = `translate(${rx.toFixed(1)} ${ry.toFixed(1)}) rotate(${a.toFixed(1)})`;
        s += `<path class="${cls}" transform="${at}" d="M0 0C${(L * .3).toFixed(1)} ${-w} ${(L * .82).toFixed(1)} ${(-w * .7).toFixed(1)} ${L.toFixed(1)} 0C${(L * .82).toFixed(1)} ${(w * .45).toFixed(1)} ${(L * .3).toFixed(1)} ${(w * .8).toFixed(1)} 0 0Z"/><path class="u-shaft" transform="${at}" d="M4 0L${(L * .92).toFixed(1)} 0"/>`;
      }
      return s;
    };
    const bez = (p0, p1, p2, p3, t) => { const m = 1 - t; return [0, 1].map((k) => m * m * m * p0[k] + 3 * m * m * t * p1[k] + 3 * m * t * t * p2[k] + t * t * t * p3[k]); };
    const cols = ["#ffd3e9", "#f6c8ff", "#dccbff", "#c9d9ff", "#c4efff", "#fff1c9", "#ffd3e9", "#e6ccff"];
    let mane = "", tail = "";
    for (let i = 0; i < 8; i++) {
      const [x, y] = bez([168, 78], [184, 62], [196, 44], [212, 32], .08 + i * .12), ex = x - 40 - i * 3, ey = y + 16 + i * 2;
      mane += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}C${(x - 10).toFixed(1)} ${(y - 12).toFixed(1)} ${(x - 26).toFixed(1)} ${(y + 12).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${cols[i]}"/>`;
    }
    for (let i = 0; i < 7; i++) tail += `<path d="M72 ${86 + i * 3}C46 ${74 + i * 5} 30 ${98 + i * 4} ${4 + i * 2} ${84 + i * 9}" stroke="${cols[i]}"/>`;
    return `<svg class="uni" viewBox="-10 -60 310 220" role="img" aria-label="A unicorn made from the recipe">
      <defs>
        <linearGradient id="u-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f6f0ff"/><stop offset="1" stop-color="#dccff5"/></linearGradient>
        <linearGradient id="u-feather" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3ecff"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
        <linearGradient id="u-far" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cbbbe8"/><stop offset="1" stop-color="#e4daf7"/></linearGradient>
        <linearGradient id="u-horn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9a83a"/><stop offset=".55" stop-color="#ffd96b"/><stop offset="1" stop-color="#fff6d2"/></linearGradient>
      </defs>
      <g class="p p-wing" data-part="wings"><g class="u-flap far">${fan(9, 158, 78, -168, -112, 100, 10, "u-ffar", 140, 38)}</g></g>
      <g class="p p-legs" data-part="hooves" filter="url(#claySoft)">
        <path d="M184 114L200 130L188 144M86 112L64 120L40 118" fill="none" stroke="#d3c4ee" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="187" cy="146" rx="6.5" ry="5" fill="#e0b04e"/><ellipse cx="37" cy="118" rx="5" ry="6.5" fill="#e0b04e"/>
      </g>
      <g class="p p-tail" data-part="tail"><g class="tail-in" fill="none" stroke-linecap="round" stroke-width="7">${tail}</g></g>
      <g class="p p-body" data-part="body">
        <g filter="url(#claySoft)"><path fill="url(#u-body)" d="M74 84C100 72 150 72 168 78C184 62 196 44 212 32C218 26 228 26 234 30C244 38 252 48 258 56C260 62 256 68 250 68C242 68 236 64 230 60C224 64 216 76 208 90C204 100 200 108 192 114C170 122 120 124 96 118C84 116 72 108 68 98C66 90 68 86 74 84Z"/>
        <path d="M222 28L215 9L230 25Z" fill="#efe6ff"/></g>
        <g fill="#fff" opacity=".6"><ellipse cx="176" cy="96" rx="13" ry="8"/><ellipse cx="90" cy="96" rx="14" ry="9"/></g>
        <path d="M232 41C235 37 240 37 243 40C240 43 235 44 232 41Z" fill="#2b2260"/><circle cx="239.5" cy="39.5" r="1.2" fill="#fff"/>
        <ellipse cx="244" cy="50" rx="6" ry="3.4" fill="#ff8fb4" opacity=".4"/>
        <path d="M249 58C251 56 254 57 254 59" fill="none" stroke="#9a86c9" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M243 64C246 66 250 66 252 64" fill="none" stroke="#a48fd6" stroke-width="1.4" stroke-linecap="round"/>
      </g>
      <g class="p p-legs" data-part="hooves" filter="url(#claySoft)">
        <path d="M194 110L214 124L206 142M100 114L80 130L54 134" fill="none" stroke="#f6f1ff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="205" cy="145" rx="7" ry="5" fill="#e7b955"/><ellipse cx="50" cy="134" rx="5" ry="7" fill="#e7b955"/>
      </g>
      <g class="p p-horn" data-part="horn"><path d="M228 29L240 29L256 -16Z" fill="url(#u-horn)" stroke="#d99a2b" stroke-width=".8"/>
        <g stroke="#cf8f24" stroke-width="1" opacity=".6" fill="none"><path d="M231 21L242 24"/><path d="M234 12L245 15"/><path d="M237 3L248 6"/><path d="M241 -6L250 -3"/></g></g>
      <g class="p p-mane" data-part="mane"><g class="mane-in" fill="none" stroke-linecap="round" stroke-width="6">${mane}<path d="M226 30C232 34 230 42 236 44" stroke="#f6c8ff" stroke-width="4"/></g></g>
      <g class="p p-wing" data-part="wings"><g class="u-flap">${fan(11, 152, 82, -178, -118, 118, 11, "u-feat", 126, 30)}${fan(8, 154, 84, -175, -128, 50, 10, "u-cov", 136, 52)}</g></g>
    </svg>`;
  };

  const garlandSVG = () => {
    const cols = ["#ffc6dc", "#cfe6ff", "#fff0b3", "#d4f4e2", "#e4d4ff"];
    const yAt = (x) => { const seg = x < 600 ? 0 : 600, u = (x - seg) / 600; return (1 - u) * (1 - u) * 8 + 2 * (1 - u) * u * 62 + u * u * 8; };
    let s = `<svg viewBox="0 0 1200 120" preserveAspectRatio="xMidYMin slice"><path d="M-10 8Q300 70 600 8Q900 70 1210 8" fill="none" stroke="#e9b9d2" stroke-width="2.5"/>`;
    for (let i = 0; i < 20; i++) {
      const x = 30 + i * 60, y = yAt(x), c = cols[i % 5];
      let lace = "";
      for (let k = 0; k <= 7; k++) {
        const u = k / 7;
        lace += `<circle cx="${(x - 22 + 22 * u).toFixed(1)}" cy="${(y + 52 * u).toFixed(1)}" r="3.6"/><circle cx="${(x + 22 - 22 * u).toFixed(1)}" cy="${(y + 52 * u).toFixed(1)}" r="3.6"/>`;
      }
      s += `<g class="pen" style="--d:${(-i * .23).toFixed(2)}s"><g fill="#fff">${lace}</g>
        <path d="M${x - 22} ${y}L${x + 22} ${y}L${x} ${y + 52}Z" fill="${c}"/>
        <path d="M${x - 13} ${y + 6}L${x + 13} ${y + 6}L${x} ${y + 37}Z" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 3"/>
        <circle cx="${x}" cy="${y + 17}" r="3.4" fill="#fff"/><circle cx="${x}" cy="${y}" r="3.4" fill="#f2c1da"/></g>`;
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
  const out = (node, wet) => { node.connect(ctx.destination); if (wet) { const g = ctx.createGain(); g.gain.value = wet; node.connect(g).connect(rev); } };
  const env = (g, t, v, a, d) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d); };
  const noise = (at, dur, o = {}) => {
    const t = ctx.currentTime + at, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = nbuf; f.type = o.type || "bandpass"; f.Q.value = o.q ?? 1;
    f.frequency.setValueAtTime(o.f || 1000, t);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    env(g, t, o.vol ?? .2, Math.min(o.attack ?? .005, dur * .9), dur);
    s.connect(f).connect(g); out(g, o.wet ?? .12);
    s.start(t, Math.random() * 1.5, dur + .05);
  };
  const osc = (at, dur, f, o = {}) => {
    const t = ctx.currentTime + at, x = ctx.createOscillator(), g = ctx.createGain();
    x.type = o.type || "sine"; x.frequency.setValueAtTime(f, t);
    if (o.f2) x.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    env(g, t, o.vol ?? .1, o.attack ?? .005, dur);
    x.connect(g); out(g, o.wet ?? .2); x.start(t); x.stop(t + dur + .05);
  };
  const bell = (f, at = 0, vol = .06) => { osc(at, 1.8, f, { vol, attack: .004, wet: .5 }); osc(at, .9, f * 2, { vol: vol * .22, attack: .003, wet: .5 }); osc(at, .45, f * 3.01, { vol: vol * .07, wet: .5 }); };
  const S = {
    squish() { noise(0, .3, { type: "lowpass", f: 1500, f2: 240, q: 7, vol: .34, attack: .03, wet: .04 }); osc(0, .22, 220, { f2: 92, vol: .07, wet: 0 }); noise(.06, .14, { f: 650, f2: 280, q: 3, vol: .12, wet: 0 }); },
    crack() {
      noise(0, .1, { type: "lowpass", f: 900, f2: 300, vol: .32, wet: .08 }); osc(0, .16, 150, { f2: 55, vol: .2, wet: 0 });
      for (let i = 0; i < 36; i++) { const at = .03 + Math.pow(Math.random(), 1.7) * 1; noise(at, .006 + Math.random() * .022, { f: 2200 + Math.random() * 5600, q: 1.2 + Math.random() * 2, vol: (.08 + Math.random() * .3) * (1 - at * .55), attack: .001, wet: .06 }); }
    },
    whoosh(d) { noise(0, d, { f: 240, f2: 2200, q: .9, vol: .24, attack: .9, wet: .3 }); noise(.6, d - .6, { f: 600, f2: 3400, q: 1.4, vol: .1, attack: .6, wet: .3 }); [72, 76, 79, 84, 88, 91, 96].forEach((m, i) => bell(mf(m), .4 + i * .32, .05)); },
    brush() { for (let i = 0; i < 3; i++) noise(i * .26, .3, { f: 3200, f2: 6500, q: .8, vol: .17, attack: .13, wet: .08 }); },
    flutter() { for (let i = 0; i < 12; i++) noise(i * .045, .035, { type: "lowpass", f: 1600, vol: .24 - i * .013, attack: .004, wet: .04 }); },
    clop() { [0, .15, .38, .53].forEach((a) => { osc(a, .07, 760, { f2: 380, vol: .2, wet: .05 }); noise(a, .02, { type: "highpass", f: 2500, vol: .12, attack: .001, wet: 0 }); }); },
    swish() { noise(0, .4, { f: 500, f2: 4200, q: 1.3, vol: .22, attack: .12, wet: .1 }); },
    chime() { [88, 91, 96, 100, 103].forEach((m, i) => bell(mf(m), i * .07, .055)); noise(0, .9, { type: "highpass", f: 7000, vol: .03, attack: .2, wet: .4 }); },
    munch() { [0, .22, .44].forEach((a) => { for (let i = 0; i < 9; i++) noise(a + Math.random() * .09, .01 + Math.random() * .02, { f: 1500 + Math.random() * 3000, q: 1.5, vol: .18, attack: .001, wet: 0 }); }); },
    plop() { osc(0, .22, 440, { f2: 110, vol: .26, wet: .1 }); osc(.14, .08, 520, { f2: 900, vol: .08, wet: .1 }); noise(0, .08, { type: "lowpass", f: 700, vol: .12, wet: 0 }); },
    sparkle() { [96, 100, 103, 108].forEach((m, i) => bell(mf(m), .05 + i * .06, .035)); }
  };
  const play = (name) => { if (audio()) S[name](); };

  /* gentle music box waltz, written for this page */
  const MEL = [[76, 1], [79, 1], [84, 1], [83, 2], [79, 1], [81, 1], [84, 1], [88, 1], [86, 3], [77, 1], [81, 1], [86, 1], [84, 2], [81, 1], [79, 1], [83, 1], [86, 1], [84, 3]];
  const BASS = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [43, 47, 50], [41, 45, 48], [41, 45, 48], [43, 47, 50], [48, 52, 55]];
  const BEAT = .36, LOOP = BASS.length * 3 * BEAT;
  let musicOn = false, loopGain = null, loopTimer = 0;
  const box = (f, t, vol, g, dur = 1.6) => {
    [[1, 1, dur], [2, .3, dur * .5], [3.003, .1, .3]].forEach(([m, v, d]) => {
      const x = ctx.createOscillator(), e = ctx.createGain();
      x.frequency.value = f * m; env(e, t, vol * v, .004, d);
      x.connect(e).connect(g); x.start(t); x.stop(t + d + .05);
    });
  };
  const playLoop = (start) => {
    if (!musicOn) return;
    const g = ctx.createGain(); g.connect(musicBus); loopGain = g;
    let b = 0;
    MEL.forEach(([m, l]) => { box(mf(m), start + b * BEAT, .085, g); b += l; });
    BASS.forEach((ch, i) => { const t = start + i * 3 * BEAT; box(mf(ch[0]), t, .07, g, 2.2); box(mf(ch[1] + 12), t + BEAT, .028, g); box(mf(ch[2] + 12), t + 2 * BEAT, .028, g); });
    [96, 100, 103, 100].forEach((m, i) => box(mf(m), start + ((i * 2 + 1) * 3 + 2.5) * BEAT, .018, g, 1));
    loopTimer = setTimeout(() => playLoop(start + LOOP), Math.max(0, (start + LOOP - ctx.currentTime - .4) * 1000));
  };
  const musicBtn = $("#music");
  const setMusicBtn = () => { musicBtn.textContent = musicOn ? "Music on" : "Music off"; musicBtn.setAttribute("aria-pressed", musicOn); };
  const startMusic = () => {
    if (!audio() || musicOn) return;
    musicOn = true;
    const t = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(t); musicBus.gain.setValueAtTime(.0001, t); musicBus.gain.exponentialRampToValueAtTime(.9, t + 1.5);
    playLoop(t + .1); setMusicBtn();
  };
  const stopMusic = () => {
    musicOn = false; clearTimeout(loopTimer);
    if (ctx) {
      const t = ctx.currentTime, g = loopGain;
      musicBus.gain.cancelScheduledValues(t); musicBus.gain.setValueAtTime(musicBus.gain.value, t); musicBus.gain.linearRampToValueAtTime(.0001, t + .5);
      setTimeout(() => { try { g && g.disconnect(); } catch (e) {} }, 600);
    }
    setMusicBtn();
  };
  musicBtn.addEventListener("click", () => (musicOn ? stopMusic() : startMusic()));

  /* ---------- effects canvas ---------- */
  const fx = $("#fx"), fg = fx.getContext("2d");
  let FW = 0, FH = 0;
  const sizeFx = () => { const d = Math.min(window.devicePixelRatio || 1, 2); FW = innerWidth; FH = innerHeight; fx.width = FW * d; fx.height = FH * d; fg.setTransform(d, 0, 0, d, 0, 0); };

  const tornado = (done) => {
    sizeFx();
    if (audio()) S.whoosh(3);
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
    el.innerHTML = list.map((g, i) => `<li><button type="button" class="ing" data-i="${i + offset}" style="--d:${(-(i + offset) * .6).toFixed(1)}s" aria-label="${g.amt} ${g.name}. Press Enter to add it to the bowl.">${shapeSVG(g)}<span class="amt">${g.amt}</span><span class="nm">${g.name}</span></button></li>`).join("");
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
      play("crack");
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

  let drag = null;
  const wire = () => {
    document.querySelectorAll(".ing").forEach((btn) => {
      btn.addEventListener("pointerdown", (e) => {
        if (btn.disabled || state !== "mixing" || (e.button && e.button !== 0)) return;
        audio();
        btn.setPointerCapture(e.pointerId);
        squish(btn); play("squish");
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
      btn.addEventListener("click", (e) => { if (e.detail === 0) { audio(); squish(btn); play("squish"); setTimeout(() => addToBowl(btn), 300); } });
    });
  };

  /* ---------- the reveal ---------- */
  const uniSec = $("#unicorn"), uniFloat = $("#uniFloat"), floor = $("#floor"), factEl = $("#fact");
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
      startMusic();
      uniFloat.querySelector(".uni").addEventListener("click", (e) => {
        const g = e.target.closest("[data-part]");
        if (g) poke(g.dataset.part, e.clientX, e.clientY);
      });
    }, 320);
  };

  const PARTS = { horn: ["Horn", "chime"], mane: ["Mane", "brush"], wings: ["Wings", "flutter"], body: ["Body", "squish"], hooves: ["Hooves", "clop"], tail: ["Tail", "swish"] };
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
      const fr = floor.getBoundingClientRect(), ur = uniSec.getBoundingClientRect(), svg = uniFloat.querySelector(".uni").getBoundingClientRect();
      const p = document.createElement("div");
      p.className = "poop"; p.innerHTML = POOP;
      p.style.left = (7 + Math.random() * 24) + "%";
      p.style.top = (fr.top - ur.top + fr.height * .62) + "px";
      p.style.setProperty("--h", (svg.height * .32) + "px");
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
    stopMusic();
    state = "mixing"; added = 0; busy = false;
    stage.classList.remove("reveal");
    uniSec.hidden = true; factEl.hidden = true;
    uniSec.querySelectorAll(".poop").forEach((p) => p.remove());
    garland.classList.remove("down");
    document.body.classList.remove("party");
    mixEl().innerHTML = "";
    countEl.textContent = `0 of ${ING.length} added`;
    captionEl.textContent = "";
    howEl.textContent = "Press an ingredient to squish it, then drag it into the bowl.";
    buildShelves();
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  });

  buildShelves();
})();

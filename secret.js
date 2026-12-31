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
    { amt: "A sprinkle of", name: "Creativity", color: "#cdb6ff", shape: "puppy", line: "Crochet flowers, vlogging and design work keep my creative side busy." }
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
    "I built CompanionCall, an app with AI voice companions, to comfort my grandfather when he wanted to call friends and family.",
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
  const pic = (n, gx, gy, cx, cy) => () => { const im = `<image href="assets/img/sec-${n}.webp" x="-4" y="-4" width="108" height="108"/>`; return { gx, gy, cx, cy, defs: "", art: im, sil: im }; };
  const ICON = {
    star: pic("star", 34, 42, 58, 42),
    lily: pic("lily", 36, 28, 52, 40),
    castle: pic("castle", 34, 60, 48, 56),
    laptop: pic("laptop", 42, 26, 58, 42),
    sprinkles: pic("sprinkles", 38, 36, 50, 50),
    puppy: pic("puppy", 40, 22, 50, 58)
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
const sheen = `<ellipse cx="${sx - 4}" cy="${sy - 6}" rx="17" ry="9" transform="rotate(-32 ${sx} ${sy})" fill="#fff" opacity=".6" filter="url(#blur3)"/>`;
    return `<svg viewBox="-6 -10 112 116" aria-hidden="true"><defs>${ic.defs}<mask id="${id}" style="mask-type:alpha">${ic.sil}</mask></defs>
      ${ic.art}
      <g class="wax" mask="url(#${id})"><rect x="-10" y="-10" width="120" height="120" fill="#fff" opacity=".22"/>${sheen}</g>
      <g class="cracks" mask="url(#${id})" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <g class="st st1">${crackSet(ic.cx, ic.cy, 4, 32, Math.random() * 6)}</g>
        <g class="st st2">${crackSet(ic.cx - 8, ic.cy + 12, 5, 38, Math.random() * 6)}</g>
        <g class="st st3">${crackSet(ic.cx + 6, ic.cy + 18, 6, 44, Math.random() * 6)}</g>
      </g></svg>`;
  };

  const BOWL = `<svg viewBox="0 0 472 336" aria-label="Mixing bowl" role="img">
      <defs><clipPath id="bowlIn"><ellipse cx="237" cy="93" rx="194" ry="48"/></clipPath>
        <radialGradient id="liq" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#f4ecff"/><stop offset="1" stop-color="#d9c8f2"/></radialGradient></defs>
      <ellipse cx="236" cy="312" rx="140" ry="13" fill="rgba(110,70,150,.2)" filter="url(#blur3)"/>
      <image href="assets/img/sec-bowl.webp" x="0" y="0" width="472" height="320"/>
      <g clip-path="url(#bowlIn)">
        <g transform="translate(237 93) scale(1 .242)"><g class="swirl"><image href="assets/img/sec-swirl.webp" x="-190" y="-190" width="380" height="380"/></g></g>
        <ellipse id="swirl" class="cover" cx="237" cy="95" rx="196" ry="50" fill="url(#liq)" filter="url(#blur3)"/>
        <g id="mix"></g>
      </g>
    </svg>`;

  const POOP = `<svg viewBox="0 0 100 92" aria-hidden="true"><g filter="url(#claySoft)">
      <path d="M8 80c0-12 15-18 42-18s42 6 42 18c0 6-19 9-42 9S8 86 8 80z" fill="#ffb3c8"/>
      <path d="M18 62c0-10 13-15 32-15s32 5 32 15c0 5-14 8-32 8s-32-3-32-8z" fill="#ffe08a"/>
      <path d="M28 46c0-8 10-12 22-12s22 4 22 12c0 4-10 6-22 6s-22-2-22-6z" fill="#a6e6c8"/>
      <path d="M44 35c-2-9 5-18 16-18c-2 6-5 11-9 15z" fill="#b9d6ff"/>
    </g>${face(50, 76, .8)}<g fill="#fff"><circle cx="30" cy="58" r="1.6"/><circle cx="66" cy="42" r="1.4"/><circle cx="72" cy="74" r="1.5"/></g></svg>`;

  /* the unicorn: an oil painted scene in layers (mane and tail move on their own) with invisible touch areas on top */
  const unicornSVG = () => {
    const layer = (n) => `<image href="assets/img/sec-uni-${n}.webp?v=51" width="680" height="510"/>`;
    const hit = (part, d) => `<path class="p" data-part="${part}" d="${d}"/>`;
    return `<svg class="uni" viewBox="0 0 680 510" role="img" aria-label="A white unicorn resting in a flower meadow">
      ${layer("base")}
      <g class="tail-in">${layer("tail")}</g><g class="mane-in">${layer("mane")}</g>${layer("front")}
      <g fill="transparent">
        ${hit("body", "M160 316C170 276 210 266 250 276L348 284L470 170L500 164L522 226L508 232L474 212L462 262L436 340L420 368L370 366L250 376L196 372L164 350Z")}
        ${hit("hooves", "M190 366L284 366L296 390L282 400L200 396ZM366 356L428 340L470 338L552 372L550 390L474 366L468 390L392 398L368 382Z")}
        ${hit("tail", "M172 286L110 294L56 334L40 390L50 424L90 446L200 450L262 448L256 430L130 426L74 404L78 372L108 326L172 310Z")}
        ${hit("mane", "M468 158L432 178L392 220L336 300L336 356L362 344L410 270L460 206Z")}
        ${hit("ears", "M442 142L456 134L474 130L476 164L446 168Z")}
        ${hit("horn", "M472 160L488 162L552 44L536 42Z")}
      </g>
    </svg>`;
  };

  // a lace valance: scalloped fans of eyelets, no flowers
  const garlandSVG = () => {
    const F = (n) => n.toFixed(1), hole = "#efd3e2";
    let s = `<svg viewBox="0 0 1200 120" preserveAspectRatio="xMidYMin slice"><rect x="-10" width="1220" height="22" fill="#fffdfb"/>`;
    for (let i = 0; i < 24; i++) {
      const cx = i * 50 + 25; let edge = "", holes = "";
      for (let k = 0; k < 9; k++) { const a = Math.PI * (k + .5) / 9; edge += `<circle cx="${F(cx - Math.cos(a) * 25)}" cy="${F(20 + Math.sin(a) * 41)}" r="4.800"/>`; }
      for (let k = 0; k < 7; k++) { const a = Math.PI * (k + .5) / 7, d = 90 - a * 57.3; holes += `<path d="M0 13C3.600 20 3.400 29 0 31C-3.400 29 -3.600 20 0 13Z" transform="translate(${cx} 19) rotate(${F(d)}) scale(${F(.72 + .28 * Math.sin(a))} ${F(.6 + .4 * Math.sin(a))})"/>`; }
      for (let k = 0; k < 9; k++) { const a = Math.PI * (k + .5) / 9; holes += `<circle cx="${F(cx - Math.cos(a) * 23.5)}" cy="${F(20 + Math.sin(a) * 38.5)}" r="1.500"/>`; }
      for (let k = 0; k < 3; k++) { const a = Math.PI * (k + .5) / 3; holes += `<circle cx="${F(cx - Math.cos(a) * 6)}" cy="${F(20 + Math.sin(a) * 7)}" r="1.900"/>`; }
      s += `<g class="pen" style="--d:${(-i * .2).toFixed(2)}s" fill="#fffdfb"><g stroke="#e9d3df" stroke-width=".8">${edge}</g><path d="M${cx - 25} 18A25 41 0 0 0 ${cx + 25} 18Z"/><g fill="${hole}">${holes}</g></g>`;
    }
    for (let x = 3; x < 1200; x += 12.5) s += `<path d="M${x} 11l3.500 -4.500l3.500 4.500l-3.500 4.500z" fill="${hole}"/>`;
    return s + `<path d="M-10 1.500H1210M-10 20H1210" stroke="#e9d3df" stroke-width="1"/></svg>`;
  };

  /* ---------- sound ---------- */
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, rev = null, nbuf = null, musicBus = null;
  const audio = () => {
    if (!ctx && AC) try { ctx = new AC(); setUp(); } catch (e) { ctx = null; }
    if (!ctx) return false;
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    return true;
  };
  const setUp = () => {
    const len = ctx.sampleRate * 2.6, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    rev = ctx.createConvolver(); rev.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = .4; rev.connect(wet).connect(ctx.destination);
    nbuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = nbuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    musicBus = ctx.createGain(); musicBus.gain.value = .0001;
    musicBus.connect(ctx.destination);
    const mw = ctx.createGain(); mw.gain.value = .6; musicBus.connect(mw).connect(rev);
  };
  window.phoneSound(() => { audio(); return ctx; });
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
    brush() { for (let i = 0; i < 3; i++) noise(i * .26, .3, { f: 3200, f2: 6500, q: .8, vol: .17, attack: .13, wet: .08 }); },
    flutter() { for (let i = 0; i < 12; i++) noise(i * .045, .035, { type: "lowpass", f: 1600, vol: .24 - i * .013, attack: .004, wet: .04 }); },
    clop() { [0, .15, .38, .53].forEach((a) => { osc(a, .07, 760, { f2: 380, vol: .2, wet: .05 }); noise(a, .02, { type: "highpass", f: 2500, vol: .12, attack: .001, wet: 0 }); }); },
    swish() { noise(0, .4, { f: 500, f2: 4200, q: 1.3, vol: .22, attack: .12, wet: .1 }); },
    chime() { [88, 91, 96, 100, 103].forEach((m, i) => bell(mf(m), i * .07, .055)); noise(0, .9, { type: "highpass", f: 7000, vol: .03, attack: .2, wet: .4 }); },
    plop() { osc(0, .22, 440, { f2: 110, vol: .26, wet: .1 }); osc(.14, .08, 520, { f2: 900, vol: .08, wet: .1 }); noise(0, .08, { type: "lowpass", f: 700, vol: .12, wet: 0 }); },
    sparkle() { [96, 100, 103, 108].forEach((m, i) => bell(mf(m), .05 + i * .06, .035)); }
  };
  /* sound files, made for this page */
  const FILES = ["horn", "hooves", "ears", "mane", "tail", "cookie", "meadow"], CLIP = {};
  let loading = null;
  const loadClips = () => loading || (loading = Promise.all(FILES.map((n) => fetch(`assets/audio/${n}.mp3?v=50`).then((r) => r.arrayBuffer()).then((d) => new Promise((ok, no) => ctx.decodeAudioData(d, ok, no))).then((b) => { CLIP[n] = b; }).catch(() => {}))));
  let lastClip = null;
  const clip = (n, vol = .9) => {
    if (!audio()) return;
    loadClips().then(() => {
      if (!CLIP[n]) return;
      const t = ctx.currentTime, src = ctx.createBufferSource(), g = ctx.createGain();
      // a new touch gently fades the one before it
      if (lastClip) lastClip.gain.setTargetAtTime(0, t, .06);
      src.buffer = CLIP[n]; src.playbackRate.value = .97 + Math.random() * .06; g.gain.value = vol;
      src.connect(g).connect(ctx.destination); src.start(); lastClip = g;
    });
  };
  const play = (name, ...a) => { if (audio()) S[name](...a); };

  /* music: an original piece for strings, harp and music box */
  const musicBtn = $("#music");
  let songOn = false, wanted = false, songSrc = null, songGain = null, songAt = 0, songPos = 0;
  const setMusicBtn = () => { musicBtn.textContent = songOn ? "Pause music" : "Play music"; musicBtn.setAttribute("aria-pressed", songOn); };
  const startSong = () => {
    if (songOn || !audio()) return;
    songOn = wanted = true; setMusicBtn();
    loadClips().then(() => {
      if (!wanted || songSrc || !CLIP.meadow) return;
      const t = ctx.currentTime;
      songSrc = ctx.createBufferSource(); songGain = ctx.createGain();
      songSrc.buffer = CLIP.meadow; songSrc.loop = true;
      songGain.gain.setValueAtTime(0, t); songGain.gain.linearRampToValueAtTime(.3, t + 1.5);
      songSrc.connect(songGain).connect(ctx.destination); songSrc.start(t, songPos); songAt = t - songPos;
    });
  };
  const pauseSong = () => {
    songOn = wanted = false; setMusicBtn();
    if (!songSrc) return;
    const t = ctx.currentTime;
    songPos = (t - songAt) % CLIP.meadow.duration;
    songGain.gain.cancelScheduledValues(t); songGain.gain.setTargetAtTime(0, t, .15); songSrc.stop(t + .8); songSrc = null;
  };
  const stopSong = () => { pauseSong(); songPos = 0; };
  musicBtn.addEventListener("click", () => songOn ? pauseSong() : startSong());

  /* ---------- effects canvas ---------- */
  const fx = $("#fx"), fg = fx.getContext("2d");
  let FW = 0, FH = 0;
  const sizeFx = () => { const d = Math.min(window.devicePixelRatio || 1, 2); FW = innerWidth; FH = innerHeight; fx.width = FW * d; fx.height = FH * d; fg.setTransform(d, 0, 0, d, 0, 0); };

  const tornado = (done) => {
    sizeFx();
    startSong();
    const r = bowlEl.getBoundingClientRect(), cx = r.left + r.width / 2, base = r.top + r.height * .29;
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
    document.getElementById("swirl").style.opacity = Math.max(0, .94 - added / 4).toFixed(2);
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
    const dx = r.left + r.width / 2 - (br.left + br.width / 2) + ox, dy = r.top + r.height * .28 - (br.top + br.height / 2) + oy;
    btn.classList.remove("dragging", "back");
    btn.classList.add("fall");
    btn.style.transform = `translate(${dx}px,${dy}px) scale(.25)`;
    setTimeout(() => {
      btn.closest("li").classList.add("done");
      btn.style.visibility = "hidden";
      play("land", added);
      bowlEl.classList.remove("wobble"); void bowlEl.offsetWidth; bowlEl.classList.add("wobble");
      mixEl().insertAdjacentHTML("beforeend", `<ellipse class="ripple" cx="237" cy="93" rx="46" ry="11" fill="none" stroke="#fff" stroke-width="2.5"/>`);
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

  const PARTS = { horn: ["Horn"], mane: ["Mane"], ears: ["Ears"], body: ["Body", "wax"], hooves: ["Hooves"], tail: ["Tail"] };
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
    if (PARTS[part][1]) play(PARTS[part][1]); else clip(part);
    uniSec.classList.remove("poke-" + part); void uniSec.offsetWidth; uniSec.classList.add("poke-" + part);
    setTimeout(() => uniSec.classList.remove("poke-" + part), part === "tail" || part === "mane" ? 2250 : 800);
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
    clip("cookie", 1);
    uniSec.classList.add("munch");
    setTimeout(() => {
      uniSec.classList.remove("munch");
      play("plop");
      const ur = uniSec.getBoundingClientRect(), svg = uniFloat.querySelector(".uni").getBoundingClientRect();
      const p = document.createElement("div");
      p.className = "poop"; p.innerHTML = POOP;
      p.style.left = (12 + Math.random() * 20) + "%";
      p.style.top = (svg.bottom - ur.top - svg.height * (.1 + Math.random() * .08)) + "px";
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
    }, 1500);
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

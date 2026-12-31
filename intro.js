// first-visit passport scan. Add ?intro to the address to play it again.
(() => {
  const KEY = "ws-intro-seen";
  const replay = new URLSearchParams(location.search).has("intro");
  let seen = false;
  try { seen = localStorage.getItem(KEY) === "1"; } catch (e) {}
  if (!replay && (seen || location.hash)) return;
  const remember = () => { try { localStorage.setItem(KEY, "1"); } catch (e) {} };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // unicorn drawing, facing right (it is mirrored in flight)
  // feathers grow along the wing arm, from the shoulder (x, y) out to the wrist (x2, y2)
  const fan = (n, x, y, a0, a1, len, w, cls, x2 = x, y2 = y) => {
    let s = "";
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1), a = a0 + (a1 - a0) * k;
      const rx = x + (x2 - x) * k, ry = y + (y2 - y) * k;
      const L = len * (.55 + .45 * Math.sin(Math.PI * (.2 + .75 * k)));
      const at = `translate(${rx.toFixed(1)} ${ry.toFixed(1)}) rotate(${a.toFixed(1)})`;
      s += `<path class="${cls}" transform="${at}" d="M0 0C${(L * .3).toFixed(1)} ${-w} ${(L * .82).toFixed(1)} ${(-w * .7).toFixed(1)} ${L.toFixed(1)} 0C${(L * .82).toFixed(1)} ${(w * .45).toFixed(1)} ${(L * .3).toFixed(1)} ${(w * .8).toFixed(1)} 0 0Z"/>`;
      s += `<path class="u-shaft" transform="${at}" d="M4 0L${(L * .92).toFixed(1)} 0"/>`;
    }
    return s;
  };
  const bez = (p0, p1, p2, p3, t) => { const m = 1 - t; return [0, 1].map((k) => m * m * m * p0[k] + 3 * m * m * t * p1[k] + 3 * m * t * t * p2[k] + t * t * t * p3[k]); };
  const maneCols = ["#ffd3e9", "#f6c8ff", "#dccbff", "#c9d9ff", "#c4efff", "#fff1c9", "#ffd3e9", "#e6ccff"];
  let mane = "";
  for (let i = 0; i < 8; i++) {
    const [x, y] = bez([168, 78], [184, 62], [196, 44], [212, 32], .08 + i * .12);
    const ex = x - 40 - i * 3, ey = y + 16 + i * 2;
    mane += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}C${(x - 10).toFixed(1)} ${(y - 12).toFixed(1)} ${(x - 26).toFixed(1)} ${(y + 12).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${maneCols[i]}"/>`;
  }
  let tail = "";
  for (let i = 0; i < 7; i++) {
    tail += `<path d="M72 ${86 + i * 3}C46 ${74 + i * 5} 30 ${98 + i * 4} ${4 + i * 2} ${84 + i * 9}" stroke="${maneCols[i]}"/>`;
  }
  const UNICORN = `
    <svg class="in-unicorn" viewBox="-10 -60 310 220" aria-hidden="true">
      <defs>
        <linearGradient id="u-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f4eeff"/><stop offset="1" stop-color="#d6c8f3"/></linearGradient>
        <linearGradient id="u-feather" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3ecff"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
        <linearGradient id="u-far" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cbbbe8"/><stop offset="1" stop-color="#e4daf7"/></linearGradient>
        <linearGradient id="u-horn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9a83a"/><stop offset=".55" stop-color="#ffd96b"/><stop offset="1" stop-color="#fff6d2"/></linearGradient>
      </defs>
      <g class="u-flap far">${fan(9, 158, 78, -168, -112, 100, 10, "u-ffar", 140, 38)}</g>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M184 114L200 130L188 144" stroke="#cdbde9" stroke-width="10"/>
        <path d="M86 112L64 120L40 118" stroke="#cdbde9" stroke-width="10"/>
      </g>
      <g fill="#e0b04e"><ellipse cx="187" cy="146" rx="6" ry="4.5"/><ellipse cx="37" cy="118" rx="4.5" ry="6"/></g>
      <g class="u-hair" fill="none" stroke-linecap="round" stroke-width="7">${tail}</g>
      <path fill="url(#u-body)" stroke="#bba8e4" stroke-width="1.3" d="M74 84C100 72 150 72 168 78C184 62 196 44 212 32C218 26 228 26 234 30C244 38 252 48 258 56C260 62 256 68 250 68C242 68 236 64 230 60C224 64 216 76 208 90C204 100 200 108 192 114C170 122 120 124 96 118C84 116 72 108 68 98C66 90 68 86 74 84Z"/>
      <g fill="#fff" opacity=".7"><ellipse cx="176" cy="96" rx="14" ry="9"/><ellipse cx="90" cy="96" rx="15" ry="10"/></g>
      <path d="M96 118C120 124 170 122 192 114" fill="none" stroke="#c7b6ea" stroke-width="5" opacity=".55"/>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M194 110L214 124L206 142" stroke="#f6f1ff" stroke-width="11"/>
        <path d="M100 114L80 130L54 134" stroke="#f6f1ff" stroke-width="11"/>
        <path d="M194 110L214 124L206 142M100 114L80 130L54 134" stroke="#c6b4ea" stroke-width="1" opacity=".8"/>
      </g>
      <g fill="#e7b955"><ellipse cx="205" cy="145" rx="6.5" ry="4.5"/><ellipse cx="50" cy="134" rx="4.5" ry="6.5"/></g>
      <path d="M222 28L215 9L230 25Z" fill="#efe6ff" stroke="#bba8e4" stroke-width="1"/>
      <path d="M228 29L240 29L256 -16Z" fill="url(#u-horn)" stroke="#d99a2b" stroke-width=".8"/>
      <g stroke="#cf8f24" stroke-width="1" opacity=".6" fill="none"><path d="M231 21L242 24"/><path d="M234 12L245 15"/><path d="M237 3L248 6"/><path d="M241 -6L250 -3"/></g>
      <path d="M232 41C235 37 240 37 243 40C240 43 235 44 232 41Z" fill="#2b2260"/>
      <circle cx="239.5" cy="39.5" r="1.2" fill="#fff"/>
      <path d="M249 58C251 56 254 57 254 59" fill="none" stroke="#9a86c9" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M244 65C247 66 250 66 252 65" fill="none" stroke="#b7a4e0" stroke-width="1.1" stroke-linecap="round"/>
      <g class="u-hair" fill="none" stroke-linecap="round" stroke-width="6">${mane}<path d="M226 30C232 34 230 42 236 44" stroke="#f6c8ff" stroke-width="4"/></g>
      <g class="u-flap">${fan(11, 152, 82, -178, -118, 118, 11, "u-feat", 126, 30)}${fan(8, 154, 84, -175, -128, 50, 10, "u-cov", 136, 52)}</g>
    </svg>`;

  const el = document.createElement("div");
  el.id = "intro";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-label", "Welcome");
  el.innerHTML = `
    <div class="in-particles" aria-hidden="true"></div>
    <div class="in-scene">
      <div class="in-sway" aria-hidden="true"><div class="in-book">
        <span class="in-corner c1"></span><span class="in-corner c2"></span>
        <div class="in-page">
          <p class="in-title">PASSPORT</p>
          <div class="in-id">
            <svg class="in-photo" viewBox="0 0 60 76"><rect width="60" height="76" rx="4"/><circle cx="30" cy="29" r="13"/><path d="M8 72c2-18 12-25 22-25s20 7 22 25z"/></svg>
            <dl><dt>Name</dt><dd>Wen San</dd><dt>Studies</dt><dd>Applied AI &amp; Analytics</dd><dt>From</dt><dd>Singapore</dd></dl>
          </div>
          <p class="in-mrz">P&lt;SGPWEN&lt;SAN&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br>WS2028&lt;&lt;&lt;SIN&lt;&lt;&lt;AI&lt;&lt;&lt;ANALYTICS&lt;&lt;&lt;</p>
          <span class="in-beam"></span>
          <span class="in-gloss"></span>
          <span class="in-glow"></span>
          <svg class="in-stamp" viewBox="0 0 160 160"><circle cx="80" cy="80" r="74"/><circle cx="80" cy="80" r="62" class="in-dash"/><text x="80" y="52">SINGAPORE</text><text x="80" y="91" class="in-big">WELCOME</text><text x="80" y="120">ADMITTED</text></svg>
        </div>
      </div></div>
      <p class="in-status" role="status">Welcome, traveller</p>
      <button type="button" class="in-go">Tap to begin</button>
      <p class="in-note">Turn your sound on</p>
    </div>
    <canvas class="in-trail" aria-hidden="true"></canvas>
    ${UNICORN}
    <button type="button" class="in-skip">Skip</button>`;
  document.body.appendChild(el);
  document.documentElement.classList.add("intro-on");

  // floating particles
  if (!still) {
    const pc = el.querySelector(".in-particles");
    for (let i = 0; i < 28; i++) {
      const d = document.createElement("span");
      d.className = "in-dot";
      d.style.cssText = `left:${Math.random()*100}%;top:${60+Math.random()*50}%;animation-duration:${5+Math.random()*8}s;animation-delay:${-Math.random()*10}s;width:${2+Math.random()*3}px;height:${2+Math.random()*3}px;opacity:${.15+Math.random()*.2}`;
      pc.appendChild(d);
    }
  }

  const go = el.querySelector(".in-go"), status = el.querySelector(".in-status");
  const timers = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));
  let done = false;

  /* ---------- sound ---------- */
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, bus = null, ambOn = false, ambTimer = 0;
  try {
    ctx = new AC();
    // soft wind chime bus: gentle low pass plus a long, airy reverb
    bus = ctx.createGain(); bus.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3800;
    const dry = ctx.createGain(); dry.gain.value = .7;
    const wet = ctx.createGain(); wet.gain.value = .5;
    const rev = ctx.createConvolver(), len = ctx.sampleRate * 3.2, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    rev.buffer = ir;
    bus.connect(lp); lp.connect(dry).connect(ctx.destination); lp.connect(rev).connect(wet).connect(ctx.destination);
  } catch (e) { ctx = null; }

  const live = () => ctx && ctx.state === "running";
  const fadeBus = (to, s) => {
    if (!bus) return;
    const t = ctx.currentTime;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setValueAtTime(bus.gain.value, t);
    bus.gain.linearRampToValueAtTime(to, t + s);
  };
  // one chime: a soft strike with a few bell overtones that ring out
  const bell = (f, at = 0, vol = .04) => {
    if (!live()) return;
    const t = ctx.currentTime + at;
    [[1, 1, 3.4], [2.0, .22, 1.8], [2.76, .08, 1], [5.4, .025, .5]].forEach(([m, v, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f * m;
      o.detune.value = (Math.random() - .5) * 8;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol * v, t + .02);
      g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(bus);
      o.start(t); o.stop(t + d + .1);
    });
  };
  // E major pentatonic, so any notes that ring together sound pleasant
  const NOTES = [659.25, 739.99, 830.61, 987.77, 1108.73, 1318.51];
  const ambient = () => {
    if (!ambOn) return;
    const n = Math.random() < .35 ? 2 + Math.floor(Math.random() * 2) : 1;
    for (let i = 0; i < n; i++) bell(NOTES[Math.floor(Math.random() * NOTES.length)], i * (.12 + Math.random() * .15), .025 + Math.random() * .02);
    ambTimer = setTimeout(ambient, 550 + Math.random() * 1000);
  };
  const beginAmbient = () => {
    if (ambOn || done || !live()) return;
    ambOn = true;
    fadeBus(1, 2);
    ambient();
  };
  const stopPhoneSound = window.phoneSound(() => ctx);
  const unlock = () => { if (ctx) ctx.resume().then(beginAmbient).catch(() => {}); };

  const tone = (freq, at, len, type = "sine", vol = .18, end = freq) => {
    if (!live()) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(end, t + len);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .015);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + len + .05);
  };
  const scanNoise = (len) => {
    if (!live()) return;
    const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (Math.floor(i / ctx.sampleRate * 28) % 2 ? .35 : 1);
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime;
    src.buffer = buf;
    f.type = "bandpass"; f.Q.value = 6;
    f.frequency.setValueAtTime(900, t);
    f.frequency.linearRampToValueAtTime(2600, t + len / 2);
    f.frequency.linearRampToValueAtTime(900, t + len);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(.22, t + .08);
    g.gain.setValueAtTime(.22, t + len - .12);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    src.connect(f).connect(g).connect(ctx.destination);
    src.start();
    tone(120, 0, len, "sawtooth", .035);
  };

  // sparkle burst from stamp center
  const sparkle = () => {
    const page = el.querySelector(".in-page");
    const rect = page.getBoundingClientRect();
    const cx = rect.width * .73, cy = rect.height * .72;
    const colors = ["#ffb703","#6ff0b0","#ff6b9d","#79b8ff","#fff"];
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("span");
      s.className = "in-spark";
      const angle = (i / 14) * Math.PI * 2 + (Math.random() - .5) * .6;
      const dist = 40 + Math.random() * 60;
      s.style.cssText = `left:${cx}px;top:${cy}px;--sx:${Math.cos(angle)*dist}px;--sy:${Math.sin(angle)*dist}px;background:${colors[i%colors.length]};animation-delay:${Math.random()*.12}s;width:${3+Math.random()*3}px;height:${3+Math.random()*3}px`;
      page.appendChild(s);
    }
  };

  const finish = () => {
    if (done) return;
    done = true;
    remember();
    timers.forEach(clearTimeout);
    ambOn = false;
    clearTimeout(ambTimer);
    if (live()) fadeBus(0, .9);
    el.classList.add("out");
    document.documentElement.classList.remove("intro-on");
    setTimeout(() => { el.remove(); stopPhoneSound(); if (ctx) ctx.close(); }, still ? 50 : 1000);
  };

  /* ---------- unicorn flight: bottom left to top right, leaving a rainbow ---------- */
  const fly = () => {
    const u = el.querySelector(".in-unicorn"), cv = el.querySelector(".in-trail");
    const W = innerWidth, H = innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    const g = cv.getContext("2d");
    g.scale(dpr, dpr);
    const uw = Math.max(Math.min(W * .58, 230), Math.min(W * .34, H * .6, 400)), uh = uw * 220 / 310;
    u.style.width = uw + "px";
    const P = [[-uw * .7, H + uh * .7], [W * .2, H * .58], [W * .66, H * .62], [W + uw * 1.1, -uh * 1.2]];
    const deriv = (t) => { const m = 1 - t; return [0, 1].map((k) => 3 * (m * m * (P[1][k] - P[0][k]) + 2 * m * t * (P[2][k] - P[1][k]) + t * t * (P[3][k] - P[2][k]))); };
    const cols = ["#ff5c8a", "#ff9f43", "#ffd84d", "#5ee39a", "#4cc3ff", "#a98bff"];
    const bw = uw * .034, pts = [], sparks = [];
    const dur = 3000, t0 = performance.now();
    let handed = false;
    u.style.opacity = 1;
    if (live()) {
      fadeBus(1, .3);
      [659.25, 739.99, 830.61, 987.77, 1108.73, 1318.51, 1479.98, 1661.22].forEach((f, i) => bell(f, .1 + i * .16, .05));
    }
    const step = (now) => {
      if (!el.isConnected) return;
      const t = Math.min(1, (now - t0) / dur);
      const e = .5 - Math.cos(Math.PI * t) / 2;
      const [x, y] = bez(P[0], P[1], P[2], P[3], e);
      let [dx, dy] = deriv(Math.min(.999, Math.max(.001, e)));
      const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const rot = Math.atan2(dy, dx) * 180 / Math.PI * .42;
      const bob = Math.sin(now / 160) * uh * .03;
      u.style.transform = `translate(${x - uw / 2}px,${y - uh / 2 + bob}px) rotate(${rot}deg)`;
      // rainbow starts from the body, behind the wings
      const ox = (104 - 145) / 310 * uw, oy = (98 - 50) / 220 * uh, r = rot * Math.PI / 180;
      const tx = x + ox * Math.cos(r) - oy * Math.sin(r), ty = y + bob + ox * Math.sin(r) + oy * Math.cos(r);
      const last = pts[pts.length - 1];
      if (!last || Math.hypot(tx - last.x, ty - last.y) > 3) pts.push({ x: tx, y: ty, nx: -dy, ny: dx });
      for (let i = 0; i < 3; i++) sparks.push({ x: tx + (Math.random() - .5) * bw * 6, y: ty + (Math.random() - .5) * bw * 6, vx: (Math.random() - .5) * 1.2, vy: (Math.random() - .5) * 1.2 + .4, life: 1, r: 1 + Math.random() * 2.4 });
      g.clearRect(0, 0, W, H);
      g.lineCap = "round"; g.lineJoin = "round";
      g.shadowColor = "rgba(255,255,255,.55)"; g.shadowBlur = 16;
      cols.forEach((c, k) => {
        const o = (k - 2.5) * bw;
        g.strokeStyle = c; g.globalAlpha = .9; g.lineWidth = bw + 1.2;
        g.beginPath();
        pts.forEach((p, j) => { const X = p.x + p.nx * o, Y = p.y + p.ny * o; j ? g.lineTo(X, Y) : g.moveTo(X, Y); });
        g.stroke();
      });
      g.shadowBlur = 8; g.shadowColor = "#fff"; g.fillStyle = "#fff";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.life -= .022;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        g.globalAlpha = s.life;
        g.beginPath(); g.arc(s.x, s.y, s.r, 0, Math.PI * 2); g.fill();
      }
      g.globalAlpha = 1;
      // the site fades in as the unicorn leaves through the top right
      if (t >= .78 && !handed) { handed = true; finish(); }
      if (t < 1 || sparks.length) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // step 1: the first tap unlocks sound (browsers require it) and starts the wind chimes
  let gated = true;
  const open = () => {
    gated = false;
    unlock();
    el.classList.add("ready");
    status.textContent = "Ready to scan";
    go.textContent = "Scan passport";
    go.focus({ preventScroll: true });
  };
  el.addEventListener("click", (e) => {
    if (!gated || e.target.closest(".in-skip")) return;
    e.stopPropagation();
    e.preventDefault();
    open();
  }, true);

  // step 2: scan, with its own sound while the chimes fade away
  go.addEventListener("click", () => {
    if (gated) return;
    remember();
    go.disabled = true;
    ambOn = false;
    clearTimeout(ambTimer);
    fadeBus(0, .5);
    el.classList.add("scanning");
    status.textContent = "Scanning\u2026";
    later(150, () => scanNoise(1.8));
    later(1900, () => {
      el.classList.add("ok");
      status.textContent = "\u2713 Approved";
      tone(880, 0, .12, "sine", .12); tone(1320, .15, .3, "sine", .12);
    });
    later(2650, () => {
      el.classList.add("stamped");
      sparkle();
      tone(170, .05, .25, "sine", .45, 40);
      tone(90, .08, .18, "sine", .3, 30);
    });
    if (still) later(4200, finish);
    else { later(3300, fly); later(3300 + 4500, finish); }
  });
  el.querySelector(".in-skip").addEventListener("click", finish);
  el.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });
  go.focus({ preventScroll: true });
})();

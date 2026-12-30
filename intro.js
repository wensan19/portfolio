// first-visit passport scan. Add ?intro to the address to play it again.
(() => {
  const KEY = "ws-intro-seen";
  const replay = new URLSearchParams(location.search).has("intro");
  let seen = false;
  try { seen = localStorage.getItem(KEY) === "1"; } catch (e) {}
  if (!replay && (seen || location.hash)) return;
  const remember = () => { try { localStorage.setItem(KEY, "1"); } catch (e) {} };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      <p class="in-status" role="status">Ready to scan</p>
      <button type="button" class="in-go">Scan passport</button>
      <p class="in-note">Turn your sound on</p>
    </div>
    <svg class="in-unicorn" viewBox="0 0 120 100" aria-hidden="true">
      <g transform="translate(60,50)">
        <!-- body -->
        <ellipse cx="0" cy="8" rx="22" ry="14" fill="#f0e6ff"/>
        <!-- neck + head -->
        <path d="M18 0 Q22 -18 16 -28 Q12 -34 8 -30 Q6 -28 8 -22 L14 -6z" fill="#f0e6ff"/>
        <ellipse cx="16" cy="-30" rx="10" ry="8" fill="#f0e6ff"/>
        <!-- horn -->
        <polygon points="18,-38 21,-54 24,-37" fill="#ffd700"/>
        <line x1="19" y1="-50" x2="23" y2="-39" stroke="#ffeb80" stroke-width="1" opacity=".7"/>
        <!-- eye -->
        <circle cx="20" cy="-31" r="2" fill="#2a1f6e"/>
        <circle cx="21" cy="-32" r=".7" fill="#fff"/>
        <!-- ear -->
        <polygon points="12,-35 10,-42 16,-36" fill="#e8d4ff"/>
        <!-- rainbow mane -->
        <path d="M12 -36 Q6 -32 8 -24 Q5 -20 10 -14" fill="none" stroke="#ff6b9d" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M10 -34 Q4 -28 7 -22 Q3 -16 8 -10" fill="none" stroke="#ffb703" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M8 -32 Q2 -26 5 -18 Q1 -14 6 -6" fill="none" stroke="#6ff0b0" stroke-width="2.5" stroke-linecap="round"/>
        <!-- wings -->
        <path d="M4 -2 Q-14 -24 -6 -30 Q2 -28 8 -16 Q6 -26 -2 -34 Q6 -32 14 -18" fill="#dfc8ff" opacity=".8"/>
        <path d="M2 0 Q-16 -20 -8 -26 Q0 -24 6 -12" fill="#e8d4ff" opacity=".6"/>
        <!-- legs (galloping) -->
        <line x1="-10" y1="18" x2="-18" y2="30" stroke="#e0d0f8" stroke-width="3" stroke-linecap="round"/>
        <line x1="-4" y1="20" x2="4" y2="32" stroke="#e0d0f8" stroke-width="3" stroke-linecap="round"/>
        <line x1="6" y1="20" x2="14" y2="30" stroke="#e0d0f8" stroke-width="3" stroke-linecap="round"/>
        <line x1="12" y1="18" x2="6" y2="32" stroke="#e0d0f8" stroke-width="3" stroke-linecap="round"/>
        <!-- rainbow tail -->
        <path d="M-20 4 Q-34 -6 -38 2 Q-42 10 -34 8 Q-30 6 -22 10" fill="none" stroke="#ff6b9d" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M-20 6 Q-36 -2 -40 6 Q-44 14 -36 12 Q-32 10 -22 14" fill="none" stroke="#ffb703" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M-20 8 Q-38 2 -42 10 Q-46 18 -38 16 Q-34 14 -22 16" fill="none" stroke="#6ff0b0" stroke-width="2.5" stroke-linecap="round"/>
        <!-- sparkle dots trailing -->
        <circle cx="-30" cy="-2" r="1.5" fill="#ffd700" opacity=".8"/>
        <circle cx="-36" cy="4" r="1" fill="#ff6b9d" opacity=".7"/>
        <circle cx="-42" cy="-4" r="1.2" fill="#79b8ff" opacity=".6"/>
      </g>
    </svg>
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
  let ctx = null;
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));

  const tone = (freq, at, len, type = "sine", vol = .18, end = freq) => {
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

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    remember();
    timers.forEach(clearTimeout);
    el.classList.add("out");
    document.documentElement.classList.remove("intro-on");
    setTimeout(() => { el.remove(); if (ctx) ctx.close(); }, still ? 50 : 950);
  };

  // soft wind chimes, played before the scan starts
  const chimes = () => {
    const scale = [1319, 1568, 1760, 2093, 2349, 2637, 3136];
    let t = 0;
    for (let i = 0; i < 11; i++) {
      const f = scale[Math.floor(Math.random() * scale.length)];
      t += .08 + Math.random() * .16;
      tone(f, t, 1.1, "sine", .07, f * .995);
      tone(f * 2.76, t, .5, "sine", .012);
    }
    tone(2093, t + .2, 1.4, "sine", .06);
    tone(3136, t + .32, 1.4, "sine", .045);
  };
  const flyBack = () => {
    const u = el.querySelector(".in-unicorn").cloneNode(true);
    u.classList.remove("in-fly");
    u.classList.add("in-back");
    el.appendChild(u);
    void u.offsetWidth;
    u.classList.add("in-fly-back");
    if (ctx) {
      [3136, 2637, 2349, 2093, 1760, 1568, 1319, 1175].forEach((f, i) => {
        tone(f, i * .11, .22, "sine", .06, f * .98);
        tone(f * 1.5, .04 + i * .11, .12, "triangle", .025);
      });
    }
  };

  const LEAD = still ? 0 : 1700;
  go.addEventListener("click", () => {
    remember();
    go.disabled = true;
    status.textContent = "Welcome";
    el.classList.add("chiming");
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      if (!still) chimes();
    } catch (e) { ctx = null; }
    later(LEAD, () => {
      el.classList.add("scanning");
      status.textContent = "Scanning\u2026";
      if (ctx) scanNoise(1.8);
    });
    later(LEAD + 1900, () => {
      el.classList.add("ok");
      status.textContent = "\u2713 Approved";
      if (ctx) { tone(880, 0, .12, "square", .09); tone(1320, .15, .28, "square", .09); }
    });
    later(LEAD + 2650, () => {
      el.classList.add("stamped");
      sparkle();
      if (ctx) {
        tone(170, .05, .25, "sine", .45, 40);
        tone(90, .08, .18, "sine", .3, 30);
      }
    });
    if (!still) later(LEAD + 3300, flyBack);
    later(LEAD + (still ? 4200 : 5900), finish);
  });
  el.querySelector(".in-skip").addEventListener("click", finish);
  el.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });
  go.focus({ preventScroll: true });
})();

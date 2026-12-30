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
    <svg class="in-unicorn" viewBox="0 0 230 170" aria-hidden="true">
      <defs>
        <linearGradient id="u-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece0ff"/>
        </linearGradient>
        <linearGradient id="u-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cdb6ff"/>
        </linearGradient>
        <linearGradient id="u-horn" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stop-color="#f6b42e"/><stop offset=".6" stop-color="#ffd85e"/><stop offset="1" stop-color="#fff4c2"/>
        </linearGradient>
      </defs>
      <!-- rainbow tail streaming behind -->
      <g fill="none" stroke-width="5" stroke-linecap="round">
        <path d="M70 92 C40 84 24 104 10 126" stroke="#ff5d8f"/>
        <path d="M70 97 C38 94 20 114 9 138" stroke="#ff9e3d"/>
        <path d="M71 102 C40 102 22 122 13 148" stroke="#ffd93d"/>
        <path d="M72 106 C46 112 30 128 22 150" stroke="#5fd68a"/>
        <path d="M73 110 C50 120 38 134 32 153" stroke="#53a9ff"/>
      </g>
      <!-- far legs -->
      <g fill="none" stroke="#c4aee9" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M92 114 L80 134 L70 152"/><path d="M150 116 L160 134 L170 150"/>
      </g>
      <g fill="#8d6fcf"><ellipse cx="68" cy="153" rx="6" ry="4"/><ellipse cx="172" cy="151" rx="6" ry="4"/></g>
      <!-- wing -->
      <g fill="url(#u-wing)" stroke="#b79cf0" stroke-width="1.2">
        <path d="M110 80 C88 40 60 30 42 36 C66 46 72 60 88 72 C64 58 50 60 40 66 C66 72 80 88 112 88 Z"/>
        <path d="M108 82 C92 54 72 46 58 50 C74 58 80 70 96 80 Z" fill="#e3d4ff" opacity=".7" stroke="none"/>
      </g>
      <!-- body, neck, head -->
      <path fill="url(#u-body)" stroke="#cbb8ef" stroke-width="1.5" d="M70 92 C60 80 66 70 78 72 C100 62 128 64 146 76 C150 68 150 58 156 50 C150 46 150 38 158 34 C160 26 168 24 172 28 C176 22 184 22 186 28 C190 26 196 30 194 36 L182 50 C178 54 173 54 170 48 C166 54 163 60 165 68 C169 78 160 88 150 92 C150 106 146 118 142 122 C138 124 133 122 133 117 C135 109 133 101 127 97 C111 101 91 101 79 95 C79 105 77 117 73 121 C69 123 64 121 64 116 C66 108 66 100 70 92 Z"/>
      <!-- ear -->
      <path fill="#ddccf7" d="M159 36 l-5 -13 13 9 z"/>
      <!-- horn -->
      <path fill="url(#u-horn)" stroke="#e0a022" stroke-width=".8" d="M176 26 l6 -24 6 24 z"/>
      <g stroke="#e8b23a" stroke-width="1" fill="none" opacity=".65">
        <path d="M177 20 l10 2"/><path d="M178 13 l8 2"/><path d="M180 7 l5 1"/>
      </g>
      <!-- eye -->
      <circle cx="184" cy="40" r="2.6" fill="#2a1f5e"/>
      <circle cx="185" cy="39" r=".9" fill="#fff"/>
      <!-- rainbow mane -->
      <g fill="none" stroke-width="4.5" stroke-linecap="round">
        <path d="M167 32 C157 38 159 50 151 58" stroke="#ff5d8f"/>
        <path d="M163 32 C153 40 155 52 147 62" stroke="#ff9e3d"/>
        <path d="M159 34 C149 42 151 56 143 66" stroke="#ffd93d"/>
        <path d="M155 38 C147 46 147 60 141 70" stroke="#5fd68a"/>
        <path d="M151 44 C145 52 143 64 139 74" stroke="#53a9ff"/>
      </g>
      <!-- near legs -->
      <g fill="none" stroke="#f3ebff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M128 114 L118 134 L110 152"/><path d="M142 116 L154 130 L166 146"/>
      </g>
      <g fill="#a98be6"><ellipse cx="108" cy="154" rx="6.5" ry="4"/><ellipse cx="168" cy="148" rx="6.5" ry="4"/></g>
      <!-- sparkles -->
      <g fill="#fff6c0">
        <circle cx="58" cy="68" r="2.2"/><circle cx="44" cy="98" r="1.6"/><circle cx="52" cy="124" r="1.9"/>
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
    const scale = [784, 988, 1175, 1319, 1568, 1760, 2093];
    let t = .05;
    for (let i = 0; i < 14; i++) {
      const f = scale[Math.floor(Math.random() * scale.length)];
      t += .1 + Math.random() * .17;
      tone(f, t, 1.6, "sine", .22, f * .997);
      tone(f * 2.4, t, .7, "sine", .06);
      tone(f * .5, t, 1.2, "triangle", .05);
    }
    tone(1568, t + .25, 2, "sine", .2);
    tone(2093, t + .4, 2, "sine", .16);
  };
  const flyAcross = () => {
    el.querySelector(".in-unicorn").classList.add("in-fly");
    if (ctx) {
      [1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637, 3136].forEach((f, i) => {
        tone(f, i * .2, .5, "sine", .13, f * 1.01);
        tone(f * 1.5, .05 + i * .2, .25, "triangle", .04);
      });
    }
  };

  const LEAD = still ? 0 : 2900;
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
    if (!still) later(LEAD + 3300, flyAcross);
    later(LEAD + (still ? 4200 : 6900), finish);
  });
  el.querySelector(".in-skip").addEventListener("click", finish);
  el.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });
  go.focus({ preventScroll: true });
})();

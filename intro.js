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
    <div class="in-scene">
      <div class="in-book" aria-hidden="true">
        <div class="in-page">
          <p class="in-title">PASSPORT</p>
          <div class="in-id">
            <svg class="in-photo" viewBox="0 0 60 76"><rect width="60" height="76" rx="4"/><circle cx="30" cy="29" r="13"/><path d="M8 72c2-18 12-25 22-25s20 7 22 25z"/></svg>
            <dl><dt>Name</dt><dd>Wen San</dd><dt>Studies</dt><dd>Applied AI &amp; Analytics</dd><dt>From</dt><dd>Singapore</dd></dl>
          </div>
          <p class="in-mrz">P&lt;SGPWEN&lt;SAN&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br>WS2028&lt;&lt;&lt;SIN&lt;&lt;&lt;AI&lt;&lt;&lt;ANALYTICS&lt;&lt;&lt;</p>
          <span class="in-beam"></span>
          <svg class="in-stamp" viewBox="0 0 160 160"><circle cx="80" cy="80" r="74"/><circle cx="80" cy="80" r="62" class="in-dash"/><text x="80" y="52">SINGAPORE</text><text x="80" y="91" class="in-big">WELCOME</text><text x="80" y="120">ADMITTED</text></svg>
        </div>
      </div>
      <p class="in-status" role="status">Ready to scan</p>
      <button type="button" class="in-go">Scan passport</button>
      <p class="in-note">Turn your sound on</p>
    </div>
    <button type="button" class="in-skip">Skip</button>`;
  document.body.appendChild(el);
  document.documentElement.classList.add("intro-on");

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

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    remember();
    timers.forEach(clearTimeout);
    el.classList.add("out");
    document.documentElement.classList.remove("intro-on");
    setTimeout(() => { el.remove(); if (ctx) ctx.close(); }, still ? 50 : 850);
  };

  go.addEventListener("click", () => {
    remember();
    go.disabled = true;
    el.classList.add("scanning");
    status.textContent = "Scanning…";
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      scanNoise(1.8);
    } catch (e) { ctx = null; }
    later(1900, () => {
      el.classList.add("ok");
      status.textContent = "✓ Approved";
      if (ctx) { tone(880, 0, .12, "square", .09); tone(1320, .15, .28, "square", .09); }
    });
    later(2650, () => {
      el.classList.add("stamped");
      if (ctx) tone(170, .2, .22, "sine", .5, 45);
    });
    later(4100, finish);
  });
  el.querySelector(".in-skip").addEventListener("click", finish);
  el.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });
  go.focus({ preventScroll: true });
})();

// makes page sounds work on phones
window.phoneSound = (getCtx) => {
  // iPhone: count these sounds as playback, so the silent switch does not mute them
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let quiet = null;
  if (apple && !navigator.audioSession) {
    // older iPhones need a silent clip playing for the same effect
    const n = 4000, b = new DataView(new ArrayBuffer(44 + n)), w = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    w(0, "RIFF"); b.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, "data"); b.setUint32(40, n, true);
    for (let i = 0; i < n; i++) b.setUint8(44 + i, 128);
    quiet = new Audio(URL.createObjectURL(new Blob([b.buffer], { type: "audio/wav" })));
    quiet.loop = true; quiet.setAttribute("playsinline", "");
  }
  // phones only allow sound when the finger lifts, so try again on every touch until it runs
  const wake = () => {
    const c = getCtx();
    if (!c || c.state === "closed") return;
    if (c.state !== "running") c.resume().catch(() => {});
    if (quiet && quiet.paused) quiet.play().catch(() => {});
  };
  const EV = ["touchend", "pointerup", "click", "keydown"];
  EV.forEach((e) => document.addEventListener(e, wake, { capture: true, passive: true }));
  document.addEventListener("visibilitychange", () => { if (document.hidden) { if (quiet) quiet.pause(); } else wake(); });
  return () => { EV.forEach((e) => document.removeEventListener(e, wake, { capture: true })); if (quiet) quiet.pause(); };
};

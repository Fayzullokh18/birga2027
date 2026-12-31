// "Sovg‘a yomg‘iri": Ayiqpolvon qopi bilan tushayotgan sovg‘alarni tutadi. 30 soniya, ketma-ket tutilsa ochko ko‘payadi.
function startGame(cv, onHud, onEnd) {
  const c = cv.getContext("2d"), T = { "wrapped-gift": [10, 40], "chocolate-bar": [15, 20], "star": [30, 9], "alarm-clock": [0, 5], "bomb": [-20, 20] };
  const im = {}; Object.keys(T).forEach(k => { im[k] = new Image(); im[k].src = `img/${k}.webp`; });
  let W, H, d, x, tx, items = [], pops = [], score = 0, combo = 0, best = 0, left = 30, spawn = 0, last = 0, over = false, mood = "happy", moodT = 0, slow = 0, shake = 0;
  function size() { d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; if (x == null) x = tx = W / 2; }
  size(); const ro = new ResizeObserver(size); ro.observe(cv);
  const move = e => { const r = cv.getBoundingClientRect(); tx = Math.max(36, Math.min(W - 36, e.clientX - r.left)); e.preventDefault(); };
  cv.addEventListener("pointerdown", move); cv.addEventListener("pointermove", move);
  const key = e => { if (e.key === "ArrowLeft") tx = Math.max(36, tx - 60); if (e.key === "ArrowRight") tx = Math.min(W - 36, tx + 60); }; addEventListener("keydown", key);
  const mult = () => Math.min(5, 1 + Math.floor(combo / 5));
  function add() { let r = Math.random() * 94, k; for (k in T) if ((r -= T[k][1]) < 0) break; const p = 1 - left / 30; items.push({ k, x: 26 + Math.random() * (W - 52), y: -30, v: (H * .3) * (1 + p * 1.1) * (.85 + Math.random() * .4), a: Math.random() * 6, s: k === "star" ? 38 : 46 }); }
  function hit(i) {
    if (i.k === "bomb") { score = Math.max(0, score - 20); combo = 0; shake = .35; mood = "sad"; moodT = .8; pops.push({ x: i.x, y: H - 110, t: "−20", l: 1, c: "#ff8fa3" }); Sound.fx("bad"); return; }
    if (i.k === "alarm-clock") { left = Math.min(30, left + 3); slow = 2.5; mood = "wow"; moodT = .8; pops.push({ x: i.x, y: H - 110, t: "+3 soniya", l: 1, c: "#7fe7ff" }); Sound.fx("ding"); return; }
    combo++; best = Math.max(best, combo); const g = T[i.k][0] * mult(); score += g; mood = i.k === "star" ? "love" : "laugh"; moodT = .5; pops.push({ x: i.x, y: H - 110, t: "+" + g, l: 1, c: "#ffc76b" }); Sound.fx(i.k === "star" ? "ding" : "pop");
  }
  function frame(t) {
    if (over) return; if (!cv.isConnected) return stop();
    const dt = Math.min(.05, (t - (last || t)) / 1000); last = t; left -= dt; spawn -= dt; slow = Math.max(0, slow - dt); moodT -= dt; shake = Math.max(0, shake - dt); if (moodT < 0) mood = "happy";
    if (spawn < 0 && left > 1) { add(); spawn = .62 - (1 - left / 30) * .3; }
    x += (tx - x) * Math.min(1, dt * 14);
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); if (shake) c.translate(Math.sin(t) * 5, 0);
    const top = H - 92;
    items = items.filter(i => {
      i.y += i.v * dt * (slow ? .5 : 1); i.a += dt * 2;
      if (i.y > top - 8 && i.y < top + 34 && Math.abs(i.x - x) < 46) { hit(i); return false; }
      if (i.y > H + 30) { if (i.k !== "bomb" && i.k !== "alarm-clock") combo = 0; return false; }
      c.save(); c.translate(i.x, i.y); c.rotate(Math.sin(i.a) * .25); if (im[i.k].complete) c.drawImage(im[i.k], -i.s / 2, -i.s / 2, i.s, i.s); c.restore(); return true;
    });
    const m = momiqImg[mood]; if (m && m.complete) { c.save(); c.translate(x, H - 8); c.rotate(Math.max(-.2, Math.min(.2, (tx - x) * .004))); c.drawImage(m, -48, -103, 96, 103); c.restore(); }
    c.fillStyle = "#e23d5b"; c.beginPath(); c.moveTo(x - 44, H - 42); c.quadraticCurveTo(x, H - 26, x + 44, H - 42); c.quadraticCurveTo(x + 52, H - 2, x, H - 2); c.quadraticCurveTo(x - 52, H - 2, x - 44, H - 42); c.fill(); c.strokeStyle = "#ffc76b"; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 44, H - 42); c.quadraticCurveTo(x, H - 26, x + 44, H - 42); c.stroke();
    c.textAlign = "center"; c.font = "700 22px 'Golos Text',sans-serif"; pops = pops.filter(p => { p.l -= dt * 1.3; p.y -= dt * 60; if (p.l <= 0) return false; c.globalAlpha = Math.min(1, p.l * 2); c.fillStyle = p.c; c.fillText(p.t, p.x, p.y); c.globalAlpha = 1; return true; });
    onHud(score, Math.max(0, Math.ceil(left)), mult());
    if (left <= 0) { stop(); onEnd(score, best); return; }
    requestAnimationFrame(frame);
  }
  function stop() { over = true; ro.disconnect(); removeEventListener("keydown", key); }
  requestAnimationFrame(frame); return stop;
}

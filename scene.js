// Ertak manzaralari: qishloq, hovli, maydon. Suhbat oldinga yurgan sari yarim tunga yaqinlashamiz.
const Scene = (() => {
  const el = document.getElementById("scene"), wide = matchMedia("(min-aspect-ratio: 1/1)"), src = n => `img/manzara${n}-${wide.matches ? "k" : "t"}.webp`;
  el.innerHTML = [1, 2, 3].map(n => `<div class="sc" data-n="${n}"></div>`).join("") + `<img class="fir l" src="img/archa-chap.webp" alt=""><img class="fir r" src="img/archa-ong.webp" alt="">`;
  const L = [...el.querySelectorAll(".sc")]; let cur = 0;
  const load = n => { const d = L[n - 1], u = src(n); if (d && d.dataset.u !== u) { d.dataset.u = u; d.style.backgroundImage = `url(${u})`; } };
  const place = n => { if (n === cur) return; cur = n; load(n); const i = new Image(), on = () => { if (cur === n) L.forEach((d, k) => d.classList.toggle("on", k === n - 1)); }; i.onload = i.onerror = on; i.src = src(n); setTimeout(() => load(n + 1), 2500); };
  wide.addEventListener("change", () => L.forEach((d, k) => d.dataset.u && load(k + 1)));
  // shisha chiroqlar: sim, patron, tola va shu’la
  const GC = [["#ff3b30", "#7a0c0c", "#ffd0b8"], ["#ffb02e", "#7a4300", "#fff4c8"], ["#2fd16b", "#075a2c", "#e0ffd8"], ["#3a8dff", "#0a2c80", "#d8ecff"], ["#ff5fa8", "#7d1048", "#ffe0ee"]], gar = document.getElementById("garland");
  function bulbs() {
    const n = innerWidth < 600 ? 9 : innerWidth < 1000 ? 13 : 19, W = 100 * n, ys = x => 14 + 13 * Math.sin(Math.PI * ((x / 300) % 1)); if (gar.dataset.n == n) return; gar.dataset.n = n;
    let d = `M0 14`; for (let x = 6; x <= W; x += 6) d += `L${x} ${ys(x).toFixed(1)}`;
    const G = GC.map((c, i) => `<radialGradient id="gl${i}" cx=".42" cy=".62" r=".62"><stop offset="0" stop-color="${c[2]}"/><stop offset=".3" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient><radialGradient id="gd${i}" cx=".4" cy=".55" r=".7"><stop offset="0" stop-color="${c[0]}" stop-opacity=".62"/><stop offset="1" stop-color="${c[1]}" stop-opacity=".95"/></radialGradient><radialGradient id="gh${i}"><stop offset="0" stop-color="${c[0]}" stop-opacity=".75"/><stop offset=".35" stop-color="${c[0]}" stop-opacity=".28"/><stop offset="1" stop-color="${c[0]}" stop-opacity="0"/></radialGradient>`).join("");
    let b = ""; const P = "M-9 0C-21 11-19 31 0 52 19 31 21 11 9 0Z";
    for (let i = 0; i < n; i++) { const x = 50 + i * 100, k = i % 5, a = Math.sin(i * 2.3) * 9; b += `<g class="gb" style="--d:${(-i * .73).toFixed(2)}s" transform="translate(${x} ${ys(x).toFixed(1)}) rotate(${a.toFixed(1)})"><circle class="gh" cx="0" cy="38" r="72" fill="url(#gh${k})"/><g transform="translate(0 15)"><path d="${P}" fill="url(#gd${k})"/><path class="gl" d="${P}" fill="url(#gl${k})"/><path class="gl" d="M-4 4L-3 20 0 14 3 20 4 4" fill="none" stroke="#fffbe6" stroke-width="1.8"/><path d="M-11 9Q-15 19-9 29" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".8"/><circle cx="8" cy="25" r="1.8" fill="#fff" opacity=".6"/></g><path d="M-9-3h18l1.500 19h-21z" fill="#16241c"/><path d="M-9 3h18M-9.500 8h19M-10 13h20" stroke="#4d6b58" stroke-width="1.400"/></g>`; }
    gar.innerHTML = `<svg viewBox="0 0 ${W} 100" preserveAspectRatio="xMidYMin meet"><defs>${G}</defs><path d="${d}" transform="translate(0 2)" fill="none" stroke="#02040c" stroke-width="5" opacity=".5"/><path d="${d}" fill="none" stroke="#1d3326" stroke-width="4"/><path d="${d}" fill="none" stroke="#4f7a5e" stroke-width="1.200" stroke-dasharray="6 5"/>${b}</svg>`;
  }
  let prog = 0; const light = () => gar.querySelectorAll(".gb").forEach((l, i, A) => l.classList.toggle("on", document.body.classList.contains("gate") || i < Math.max(1, Math.round(prog * A.length))));
  bulbs(); addEventListener("resize", () => { bulbs(); light(); }); new MutationObserver(light).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  const cv = document.getElementById("snow"), c = cv.getContext("2d"); let W, H, fl = [], sp = [];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const flake = document.createElement("canvas"); flake.width = flake.height = 32; { const g = flake.getContext("2d"), r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, "#fff"); r.addColorStop(.35, "#ffffffd0"); r.addColorStop(1, "#ffffff00"); g.fillStyle = r; g.fillRect(0, 0, 32, 32); }
  function size() { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); fl = Array.from({ length: calm ? 0 : Math.min(90, W / 6) }, () => { const z = Math.random(), k = z > .94 ? 5 : z > .6 ? 2 : 1; return { x: Math.random() * W, y: Math.random() * H, k, r: (Math.random() * 1.6 + 1.7) * k * (k > 2 ? 1.2 : 1), a: k > 2 ? .3 : k > 1 ? .85 : .6, g: Math.random() < .14, v: (Math.random() * .4 + .35) * Math.sqrt(k), p: Math.random() * 6 }; }); }
  addEventListener("resize", size); size();
  (function loop() {
    if (!document.hidden) {
      c.clearRect(0, 0, W, H); // uch qatlam qor: uzoqdagi mayda, yaqindagi yirik va xira
      fl.forEach(f => { if (f.g) return; f.y += f.v; f.p += .012; f.x += Math.sin(f.p) * .35 * f.k + .12 * f.k; if (f.y > H + 30) { f.y = -30; f.x = Math.random() * W; } c.globalAlpha = f.a; c.drawImage(flake, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2); });

      // chiroqlardan ko‘tarilayotgan uchqunlar
      fl.forEach(f => { if (!f.g) return; f.y -= f.v * .7; f.p += .02; f.x += Math.sin(f.p) * .5; if (f.y < -4) { f.y = H + 4; f.x = Math.random() * W; } c.globalAlpha = .35 + .35 * Math.sin(f.p * 2.3); c.fillStyle = "#ffcf7a"; c.beginPath(); c.arc(f.x, f.y, 1.7, 0, 7); c.fill(); });
      sp = sp.filter(s => (s.l -= .014) > 0);
      sp.forEach(s => { s.x += s.vx; s.y += s.vy; s.vy += .045; s.vx *= .985; c.globalAlpha = Math.min(1, s.l); c.fillStyle = s.c; c.beginPath(); c.arc(s.x, s.y, 2.4, 0, 7); c.fill(); }); c.globalAlpha = 1;
    }
    requestAnimationFrame(loop);
  })();
  const boom = (x = Math.random() * W, y = Math.random() * H * .4 + 60, n = 60) => { const k = ["#ffc76b", "#ff5d73", "#9ff0e2", "#fff", "#c79bff"][Math.random() * 5 | 0]; for (let i = 0; i < n && sp.length < 700; i++) { const a = Math.random() * 6.3, v = Math.random() * 4.4 + .6; sp.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1.1, c: Math.random() > .3 ? k : "#fff" }); } };
  const show = n => { for (let i = 0; i < n; i++) setTimeout(boom, i * 330); };
  const progress = p => { place(p < .34 ? 1 : p < .8 ? 2 : 3); prog = p; light(); };
  if (!calm && matchMedia("(hover:hover)").matches) addEventListener("pointermove", e => { el.style.setProperty("--px", (e.clientX / W - .5).toFixed(3)); el.style.setProperty("--py", (e.clientY / H - .5).toFixed(3)); }, { passive: true });
  return { boom, show, progress };
})();

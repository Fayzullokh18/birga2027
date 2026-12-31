// Tungi shahar: minoradagi soat haqiqiy Toshkent vaqtini ko‘rsatadi, archa javoblar soniga qarab yonadi.
const Scene = (() => {
  const el = document.getElementById("scene");
  let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  let stars = "", town = "", lights = "";
  for (let i = 0; i < 70; i++) stars += `<circle cx="${(rnd() * 1200).toFixed(0)}" cy="${(rnd() * 420).toFixed(0)}" r="${(rnd() * 1.6 + .5).toFixed(1)}" opacity="${(rnd() * .7 + .3).toFixed(2)}"/>`;
  const win = (x, y, w, h) => { let s = ""; for (let a = x + 8; a < x + w - 10; a += 17) for (let b = y + 12; b < y + h - 14; b += 22) if (rnd() > .42) s += `<rect x="${a}" y="${b}" width="8" height="11" rx="1.5" fill="#ffc76b" opacity="${(rnd() * .6 + .35).toFixed(2)}"/>`; return s; };
  const house = (x, w, h) => { const y = 790 - h; town += `<rect x="${x}" y="${y}" width="${w}" height="${h + 40}" fill="#1b2450"/><path d="M${x - 4} ${y}q${w / 2 + 4}-13 ${w + 8} 0v6h-${w + 8}z" fill="#eaf2ff"/>` + win(x, y, w, h); };
  const dome = (x, w, h) => { const y = 790 - h; town += `<rect x="${x}" y="${y}" width="${w}" height="${h + 40}" fill="#222c5e"/><path d="M${x + 6} ${y}c-10-46 ${w * .2}-60 ${w / 2 - 6}-92 ${w * .3} 32 ${w / 2 + 4} 46 ${w / 2 - 6} 92z" fill="#2a8f96"/><path d="M${x + w * .3} ${y - 30}q${w * .06}-30 ${w * .2}-54" stroke="#9ff0e2" stroke-width="4" fill="none" opacity=".5"/><path d="M${x + w / 2 - 20} 800v-52q20-30 40 0v52z" fill="#ffc76b" opacity=".85"/>`; };
  house(-10, 120, 130); dome(120, 150, 120); house(285, 90, 190); house(385, 100, 110);
  house(700, 110, 150); dome(825, 130, 105); house(970, 100, 210); house(1080, 140, 140);
  const balls = [[0, -196], [-26, -150], [22, -138], [-8, -112], [-44, -92], [40, -84], [6, -66], [-62, -40], [-22, -36], [30, -30], [66, -36], [-84, 12], [-44, 16], [-2, 12], [42, 16], [84, 10]];
  balls.forEach((b, i) => lights += `<circle class="lamp" data-i="${i}" cx="${b[0]}" cy="${b[1]}" r="7" style="--c:${["#ff5d73", "#ffc76b", "#7fe7ff", "#c79bff"][i % 4]}"/>`);
  let ticks = ""; for (let i = 0; i < 12; i++) ticks += `<rect x="-2.5" y="-50" width="5" height="${i % 3 ? 7 : 13}" fill="#1a2142" transform="rotate(${i * 30})"/>`;
  el.innerHTML = `<svg viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMax slice"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1733"/><stop offset=".5" stop-color="#2b2a63"/><stop offset=".8" stop-color="#7a3f73"/></linearGradient>
<radialGradient id="moon"><stop offset="0" stop-color="#fff6dd"/><stop offset=".22" stop-color="#ffe9b8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="1000" fill="url(#sky)"/><g fill="#fff">${stars}</g><circle cx="740" cy="170" r="150" fill="url(#moon)"/>
<path d="M0 700L150 520l90 80 130-170 120 150 90-90 150 170 110-130 130 150 120-110 110 130v300H0z" fill="#3b3a78"/><path d="M370 430l-52 68 30-8 22 22 26-20 26 8zM150 520l-38 46 24-6 16 14 20-14zM840 530l-32 38 22-4 14 12 22-6z" fill="#eaf2ff" opacity=".85"/>
${town}
<g id="tower" transform="translate(-152 -40)"><path d="M548 800V470h104v330z" fill="#2f3872"/><path d="M536 470h128v-26H536z" fill="#eaf2ff"/><path d="M548 444V318h104v126z" fill="#3a4590"/><path d="M536 318h128L600 222z" fill="#e23d5b"/><path d="M536 318q12-14 28-10 10-14 26-6 10-12 24 0 14-8 24 6 16-2 26 10z" fill="#eaf2ff"/><path d="M600 222v-34" stroke="#ffc76b" stroke-width="5"/><path d="M600 170l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#ffc76b"/>
<g transform="translate(600 384) scale(1.12)"><circle r="70" fill="#ffc76b" opacity=".25"/><circle r="57" fill="#fff6dd" stroke="#ffc76b" stroke-width="6"/>${ticks}<path id="hh" d="M-4 8L0-32 4 8z" fill="#1a2142"/><path id="mh" d="M-3 10L0-46 3 10z" fill="#1a2142"/><path id="sh" d="M0 12V-46" stroke="#e23d5b" stroke-width="2"/><circle r="5" fill="#e23d5b"/></g>
<path d="M580 800v-60q20-34 40 0v60z" fill="#ffc76b"/>${win(552, 490, 100, 220)}</g>
<path d="M0 800q200-46 420-12t420-8 360 8v212H0z" fill="#dfeaff"/><path d="M0 850q300-50 640-8t560-14v172H0z" fill="#b9cdf3"/>
<g id="archa" transform="translate(790 870)"><rect x="-14" y="30" width="28" height="50" fill="#5d3a3a"/><path d="M0-200L58-104H30L84-30H50l56 78q-106 30-212 0l56-78h-34l54-74h-28z" fill="#1f7a63"/><path d="M0-200L58-104H30q-30 12-60 0h-28zM-50-30q50 20 100 0h34L50-76q-50 20-100 0l-34 46z" fill="#2f9b7c"/>${lights}<path class="top" d="M0-228l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z" fill="#4c5a7c"/></g></svg>`;
  const q = s => el.querySelector(s);
  function clock() {
    const t = new Date(Date.now() + 5 * 36e5), h = t.getUTCHours(), m = t.getUTCMinutes(), s = t.getUTCSeconds();
    q("#hh").setAttribute("transform", `rotate(${(h % 12) * 30 + m / 2})`); q("#mh").setAttribute("transform", `rotate(${m * 6 + s / 10})`); q("#sh").setAttribute("transform", `rotate(${s * 6})`);
  }
  clock(); setInterval(clock, 1000);
  const cv = document.getElementById("snow"), c = cv.getContext("2d"); let W, H, fl = [], sp = [];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size() { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); fl = Array.from({ length: calm ? 0 : Math.min(90, W / 6) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.4 + .8, v: Math.random() * .7 + .35, p: Math.random() * 6 })); }
  addEventListener("resize", size); size();
  (function loop() {
    if (!document.hidden) {
      c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.globalAlpha = .8; c.beginPath();
      fl.forEach(f => { f.y += f.v; f.p += .012; f.x += Math.sin(f.p) * .35; if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; } c.moveTo(f.x + f.r, f.y); c.arc(f.x, f.y, f.r, 0, 7); }); c.fill();
      sp = sp.filter(s => (s.l -= .014) > 0);
      sp.forEach(s => { s.x += s.vx; s.y += s.vy; s.vy += .045; s.vx *= .985; c.globalAlpha = Math.min(1, s.l); c.fillStyle = s.c; c.beginPath(); c.arc(s.x, s.y, 2.4, 0, 7); c.fill(); }); c.globalAlpha = 1;
    }
    requestAnimationFrame(loop);
  })();
  const boom = (x = Math.random() * W, y = Math.random() * H * .4 + 60, n = 60) => { const k = ["#ffc76b", "#ff5d73", "#9ff0e2", "#fff", "#c79bff"][Math.random() * 5 | 0]; for (let i = 0; i < n && sp.length < 700; i++) { const a = Math.random() * 6.3, v = Math.random() * 4.4 + .6; sp.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1.1, c: Math.random() > .3 ? k : "#fff" }); } };
  const show = n => { for (let i = 0; i < n; i++) setTimeout(boom, i * 330); };
  const progress = p => { el.querySelectorAll(".lamp").forEach((l, i) => l.classList.toggle("on", i < Math.round(p * balls.length))); document.querySelectorAll("#garland i").forEach((l, i, A) => l.classList.toggle("on", i < Math.round(p * A.length))); q(".top").setAttribute("fill", p >= 1 ? "#ffc76b" : "#4c5a7c"); };
  return { boom, show, progress };
})();

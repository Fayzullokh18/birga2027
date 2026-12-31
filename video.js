// "2026 sarhisobi": bir xil qolip, matn va rasmlar javoblarga qarab. Birinchi ko‘rsatishda o‘zi videoga yoziladi.
const VID = { W: 720, H: 1280, D: 3.6 };
function scenes(a, me) {
  const n = first(a), age = ageOf(a), hb = (a.hobbies || "").split(", ").filter(Boolean);
  const img = (list, v, d) => (list.find(x => x.v === v) || {}).img || d, Q = k => { const q = QUESTIONS.find(x => x.k === k); return typeof q.opts === "function" ? q.opts(a) : q.opts || []; };
  const S = [];
  S.push({ bg: ["#0d1733", "#5a2f6e"], m: "salom", im: ["fireworks", "mirror-ball", "sparkler"], fx: "orbit", k: "2026 sarhisobi", t: n, s: "Bosh rolda: siz" });
  if (age && age > 0 && age < 100) S.push({ bg: ["#5b1636", "#e23d5b"], m: "wow", im: ["shortcake", "balloon", "party-popper"], fx: "rise", k: "Shu yili", t: `${age} yosh`, s: age < 18 ? "Kattalar safiga tayyorgarlik ketyapti" : age < 25 ? "Pasportda katta, ko‘ngilda hali bola" : "Tajriba bor, bel og‘rig‘i ham sekin kelyapti" });
  const st = { "Maktabda o‘qiyman": ["Maktab", "Qo‘ng‘iroqqacha necha daqiqa qoldi?", "sleep", ["books", "bell", "alarm-clock"]], "Talabaman": ["Talabalik", "Bilim ko‘p, pul kam, orzu cheksiz", "cool", ["graduation-cap", "books", "pot-of-food"]], "Ishlayman": ["Ish", "365 kundan 52 tasi dushanba edi. Chidadingiz!", "sad", ["briefcase", "hot-beverage", "alarm-clock"]], "Ham o‘qiyman, ham ishlayman": ["O‘qish + ish", "Uyqu bu yil ta’tilda bo‘ldi", "sleep", ["books", "briefcase", "hot-beverage"]], "Hozircha dam olyapman": ["Dam olish", "Divan sizni bir umr eslab qoladi", "sleep", ["couch-and-lamp", "bed", "mobile-phone"]] }[a.status];
  if (st) S.push({ bg: ["#123a5c", "#1f9e86"], m: st[2], im: st[3], fx: "fall", k: "Yilning asosiy janri", t: st[0], s: st[1] });
  if (hb.length) S.push({ bg: ["#3b2a5e", "#c9548f"], m: hb.includes("Uxlash") ? "sleep" : "laugh", im: hb.slice(0, 5).map(h => img(Q("hobbies"), h, "star")), fx: "orbit", k: "Yurak nimani so‘radi", t: hb.slice(0, 2).join(", "), s: hb.length > 2 ? `va yana ${hb.length - 2} ta ishqibozlik` : "Qolganiga vaqt yetmadi" });
  const td = ["klub", "mashina", "telefon", "ichimlik", "dam"].filter(k => a[k]);
  if (td.length > 2) S.push({ bg: ["#0f3d5c", "#d9563a"], m: "cool", im: td.map(k => img(Q(k), a[k], "star")), fx: "orbit", k: "Didi joyida", t: `${a[td[0]]} va ${a[td[1]]}`, s: td.slice(2).map(k => a[k]).join(", ") });
  const gv = { "Yangi do‘stlar": "Telefon daftari og‘irlashdi, yurak yengillashdi", "Tajriba": "Xatolar ham dars ekan, faqat qimmatroq", "Yutuq": "Buni o‘zingiz qildingiz. Hech kim emas.", "Sabr": "Hech kim ko‘rmagan kunlarda ham taslim bo‘lmadingiz", "Muhabbat": "Shu yerda musiqa balandroq bo‘lishi kerak", "Asab": "Yutib yuborganlaringiz uchun alohida medal" }[a.gave];
  if (gv) S.push({ bg: ["#0f2f3f", "#d98a3a"], m: a.gave === "Asab" ? "sad" : "love", im: [img(Q("gave"), a.gave, "star"), "glowing-star"], fx: "big", k: "2026 sizga berdi", t: a.gave, s: gv });
  const mo = { "Kulib o‘tdi": ["laugh", "Kulgan kuningiz yig‘laganidan ko‘p bo‘ldi"], "Yig‘lab o‘tdi": ["sad", "Lekin mana, shu yergacha yetib keldingiz"], "Uxlab o‘tdi": ["sleep", "Ssenariy yozilgan, faqat aktyor uxlab qolgan"], "Uchib o‘tdi": ["wow", "Yanvardan dekabrgacha bitta kiprik qoqish"], "Zo‘r o‘tdi": ["cool", "Ko‘zoynakni yechmang, hali davomi bor"] }[a.mood];
  if (mo) S.push({ bg: ["#43204f", "#ff8a5c"], m: mo[0], im: [img(Q("mood"), a.mood, "star")], fx: "rain", k: "Yilning bir og‘iz bahosi", t: a.mood, s: mo[1] });
  const mn = (a.men || "").split(", ").filter(Boolean);
  if (mn.length) S.push({ bg: ["#123f3a", "#d79a35"], m: "cool", im: mn.slice(0, 5).map(x => img(Q("men"), x, "star")), fx: "orbit", k: "2026-yilda men", t: mn[0], s: mn.length > 3 ? `${mn[1]}, yana ${mn.length - 2} ta ish` : mn.slice(1).join(", ") || "Bir yilga shuning o‘zi ham yetadi" });
  if (a.moment) S.push({ bg: ["#2a2f6e", "#e08a3c"], m: "wow", im: [img(Q("moment"), a.moment, "glowing-star"), "star"], fx: "big", k: "Eng qiziq voqea", t: a.moment, s: "Buni nevaralarga ham aytib berasiz" });
  if (a.quit) S.push({ bg: ["#1a2142", "#b8323f"], m: "laugh", im: [img(Q("quit"), a.quit, "bomb")], fx: "throw", k: "2027-yilda tashlaydi", t: a.quit, s: "Guvohlar bor, ortga yo‘l yo‘q" });
  S.push({ bg: ["#05070f", "#141a33"], m: null, im: ["wilted-flower"], fx: "still", k: "", t: "Yillar ketaveradi.", s: "Yoningizda qolgan odamlar esa sizniki." });
  if (a.promise) S.push({ bg: ["#14513f", "#ffc76b"], m: "cool", im: [img(Q("promise"), a.promise, "scroll"), "scroll"], fx: "big", k: "2027 uchun va’da", t: a.promise, s: `${CHAR} guvoh, qochib bo‘lmaydi` });
  S.push({ bg: ["#0d1733", "#7a3f73"], m: "love", im: ["fireworks", "wrapped-gift", "christmas-tree", "party-popper"], fx: "finale", k: "Yangi yilingiz bilan", t: `${n}, 2027 sizniki!`, s: `Do‘stingiz ${HOST}` });
  return S;
}
function playVideo(cv, a, me, onDone) {
  const c = cv.getContext("2d"), { W, H, D } = VID, S = scenes(a, me), im = {}; cv.width = W; cv.height = H;
  S.flatMap(s => s.im).forEach(k => { if (!im[k]) { im[k] = new Image(); im[k].src = `img/${k}.webp`; } });
  const BG = [1, 2, 3].map(n => { const i = new Image(); i.src = `img/manzara${n}-t.webp`; return i; });
  const ease = x => 1 - (1 - Math.max(0, Math.min(1, x))) ** 3, back = x => { x = Math.max(0, Math.min(1, x)) - 1; return x * x * (2.7 * x + 1.7) + 1; };
  const pic = (k, x, y, s, r = 0, al = 1) => { const i = im[k]; if (!i.complete || !i.width || al <= 0 || s <= 0) return; c.save(); c.globalAlpha *= al; c.translate(x, y); c.rotate(r); c.drawImage(i, -s / 2, -s / 2, s, s); c.restore(); };
  function fit(t, max, size, font, lines = 3) { for (; size > 26; size -= 4) { c.font = `${size}px ${font}`; const L = []; let l = ""; for (const w of t.split(" ")) { const z = l ? l + " " + w : w; if (c.measureText(z).width > max && l) { L.push(l); l = w; } else l = z; } L.push(l); if (L.length <= lines && L.every(z => c.measureText(z).width <= max)) return [L, size]; } return [[t], size]; }
  function draw(T) {
    const i = Math.min(S.length - 1, Math.floor(T / D)), s = S[i], t = T - i * D, g = c.createLinearGradient(0, 0, W * .4, H); g.addColorStop(0, s.bg[0]); g.addColorStop(1, s.bg[1]);
    const b = BG[Math.min(2, i * 3 / S.length | 0)], zm = 1.04 + .1 * t / D; c.globalAlpha = 1; c.fillStyle = g; c.fillRect(0, 0, W, H); if (b.complete && b.width && s.fx !== "still") { const w = Math.max(W, H * b.width / b.height) * zm, h = w * b.height / b.width; c.drawImage(b, (W - w) / 2, (H - h) / 2, w, h); c.globalAlpha = .5; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
    c.save(); c.translate(W / 2, 800); c.rotate(T * .06); c.fillStyle = "#fff"; c.globalAlpha = s.fx === "still" ? 0 : .06; for (let k = 0; k < 12; k++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(-110, -1300); c.lineTo(110, -1300); c.fill(); } c.restore();
    c.fillStyle = "#fff"; for (let k = 0; k < 46; k++) { c.globalAlpha = .5; c.beginPath(); c.arc((k * 137 + Math.sin(T + k) * 26) % W, (k * 211 + T * (50 + k % 5 * 22)) % H, 2 + k % 4, 0, 7); c.fill(); } c.globalAlpha = 1;
    const cx = W / 2, cy = 830, N = s.im.length, p = back(t / .6);
    if (s.fx === "orbit" || s.fx === "finale") s.im.forEach((k, j) => { const A = T * .7 + j / N * 6.283; pic(k, cx + Math.cos(A) * 275 * p, cy - 20 + Math.sin(A) * 235 * p, 165, Math.sin(T * 2 + j) * .2); });
    if (s.fx === "rise") for (let j = 0; j < 9; j++) pic(s.im[j % N], 70 + j * 77 % 640, H + 120 - ((t * 330 + j * 190) % (H + 200)), 130, Math.sin(T + j) * .3, .9);
    if (s.fx === "fall") for (let j = 0; j < 8; j++) pic(s.im[j % N], 60 + j * 181 % 620, -100 + ((t * 300 + j * 230) % (H + 200)), 135, T + j, .85);
    if (s.fx === "rain") for (let j = 0; j < 12; j++) pic(s.im[0], 50 + j * 233 % 640, -90 + ((t * 420 + j * 170) % (H + 180)), 95 + j % 3 * 35, Math.sin(T * 2 + j) * .4, .9);
    if (s.fx === "big") { if (s.im[1]) for (let j = 0; j < 5; j++) pic(s.im[1], cx + Math.cos(j * 1.26 + T * .4) * 300, cy + Math.sin(j * 1.26 + T * .4) * 260, 90, 0, .8); }
    if (s.m) { const b = Math.abs(Math.sin(T * 4)) * (s.m === "sleep" ? 4 : 20), z = 460 * back((t - .1) / .55); const mi = momiqImg[s.m]; if (mi && mi.complete && z > 0) { c.save(); c.translate(cx + (s.fx === "big" ? -130 : 0), cy + 230 - b); c.rotate(Math.sin(T * 2.2) * .05); c.drawImage(mi, -z / 2, -z * 1.077, z, z * 1.077); c.restore(); } }
    if (s.fx === "big") pic(s.im[0], cx + 170, cy + 40, 300 * back((t - .4) / .5), Math.sin(T * 3) * .12);
    if (s.fx === "throw") { const u = Math.max(0, t - 1.5); pic(s.im[0], cx + 150 + u * 520, cy - u * 760 + u * u * 420, 250 * back((t - .3) / .4), u * 9); }
    if (s.fx === "still") pic(s.im[0], cx, cy, 330, Math.sin(T) * .06, ease(t / 1.2));
    c.textAlign = "center"; c.fillStyle = "#fff"; c.shadowColor = "rgba(5,8,25,.55)"; c.shadowBlur = 18;
    c.globalAlpha = ease(t / .4); c.font = "500 38px 'Golos Text',sans-serif"; c.fillText(s.k, cx, 150);
    const [L, z] = fit(s.t, 640, 92, "'Yeseva One',serif"); const y0 = 262 + (3 - L.length) * 34; c.fillStyle = "#ffe2a8"; L.forEach((l, j) => { const q = ease((t - .2 - j * .15) / .5); c.globalAlpha = q; c.fillText(l, cx, y0 + j * z * 1.08 + (1 - q) * 50); });
    const [K, y] = fit(s.s, 620, 44, "'Golos Text',sans-serif", 2); c.fillStyle = "#fff"; K.forEach((l, j) => { const q = ease((t - 1.1 - j * .15) / .5); c.globalAlpha = q; c.fillText(l, cx, 1160 + j * y * 1.3); }); c.shadowBlur = 0; c.globalAlpha = 1;
    if (s.fx === "finale") for (let f = 0; f < 4; f++) { const q = (t * .8 + f * .27) % 1; for (let k = 0; k < 22; k++) { const A = k / 22 * 6.283; c.globalAlpha = 1 - q; c.fillStyle = ["#ffc76b", "#ff5d73", "#9ff0e2", "#fff"][f]; c.beginPath(); c.arc([130, 590, 330, 480][f] + Math.cos(A) * q * 170, [520, 480, 420, 620][f] + Math.sin(A) * q * 170 + q * q * 50, 5, 0, 7); c.fill(); } } c.globalAlpha = 1;
    if (t < .25 && i) { c.globalAlpha = 1 - t / .25; c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
  }
  const total = S.length * D; let t0, rec, chunks = [], alive = true;
  try {
    const st = cv.captureStream(30), out = Sound.ctx().createMediaStreamDestination(), g = Sound.ctx().createGain(); g.gain.value = 1.6; g.connect(out); Sound.box(g, Math.ceil(total / 1.26));
    out.stream.getAudioTracks().forEach(k => st.addTrack(k)); const type = ["video/mp4;codecs=avc1.42E01F,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1,mp4a.40.2", "video/webm;codecs=vp9,opus", "video/webm", "video/mp4"].find(x => MediaRecorder.isTypeSupported(x));
    rec = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 3500000 }); rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    rec.onstop = () => { if (alive) onDone(new Blob(chunks, { type: type.split(";")[0] })); };
  } catch (e) { rec = null; }
  function loop(n) { if (!alive) return; if (!cv.isConnected) { alive = false; if (rec && rec.state !== "inactive") rec.stop(); return; } if (!t0) { t0 = n; if (rec) try { rec.start(500); } catch (e) { rec = null; } } const T = (n - t0) / 1000; draw(Math.min(T, total - .01)); if (T < total) requestAnimationFrame(loop); else if (rec) rec.stop(); else onDone(null); }
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(() => requestAnimationFrame(loop));
  return { draw, total, stop: () => { alive = false; if (rec && rec.state !== "inactive") rec.stop(); } };
}

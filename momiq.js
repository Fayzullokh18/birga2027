// Momiq: tog‘ bahodiri, o‘z qahramonimiz. Arxar shoxli, oq yungli, atlas choponli, qo‘lida fonus. momiq("laugh") SVG matnini qaytaradi.
const MOODS = ["happy", "laugh", "wow", "think", "sleep", "love", "sad", "cool", "salom"];
const Mq = (() => {
  let sd = 11; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647, f = n => n.toFixed(1);
  // bitta yung tutami: asosi (x,y), yo‘nalishi a, uzunligi l, eni w, qayrilishi k
  function lock(x, y, a, l, w, col, k = 0) {
    const c = Math.cos(a), s = Math.sin(a), p = (u, v) => `${f(x + c * u - s * v)} ${f(y + s * u + c * v)}`;
    return `<path d="M${p(-w * .4, -w)}Q${p(l * .55, -w * 1.1 + k)} ${p(l, k * 1.6)}Q${p(l * .5, w * 1.1 + k)} ${p(-w * .4, w)}Z" fill="${col}"/>`;
  }
  const mix = (a, b, t) => "#" + [0, 2, 4].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, "0")).join("");
  const tone = t => t < .5 ? mix("6f86bd", "c3d3f0", t * 2) : mix("c3d3f0", "ffffff", t * 2 - 1);
  function ruff(cx, cy, rx, ry, rings, n, l, w, skip) {
    let o = "";
    for (let r = 0; r < rings; r++) { const q = 1 - r * .17; for (let i = 0; i < n; i++) {
      const a = (i + r * .5) / n * Math.PI * 2 + rn() * .1, x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q; if (skip && skip(a, r)) continue;
      const dir = Math.atan2(Math.sin(a) * .75 + .5, Math.cos(a)), lit = .5 - Math.cos(a - .9) * .28 + r * .1 + (rn() - .5) * .16;
      o += lock(x, y, dir, l * (1 - r * .12) * (.85 + rn() * .3), w, tone(Math.max(.05, Math.min(1, lit))), (rn() - .5) * 8);
    } } return o;
  }
  function horn(m) { // arxar shoxi: uchidan asosiga qarab ustma-ust halqalar
    let o = ""; const N = 30;
    for (let i = N; i >= 0; i--) { const t = i / N, a = -.6 - t * 6.9, R = 60 * (1 - .66 * t), x = 126 + Math.cos(a) * -R * -1, y = 172 + Math.sin(a) * R, r = 30 * (1 - .8 * t); o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#hg)" stroke="#6b3d22" stroke-width="${f(2.6 - t * 1.6)}"/>`; }
    return m ? `<g transform="translate(520 0) scale(-1 1)">${o}</g>` : o;
  }
  function paw(x, y, a, sc = 1) {
    let o = ""; for (let i = 0; i < 9; i++) o += lock(-14 + (i % 3) * 3, -18 + i * 4.5, Math.PI + (i - 4) * .12, 20, 6, tone(.35 + rn() * .3));
    o += `<path d="M-14-22Q12-32 27-20Q38-6 34 8Q26 25 4 25Q-16 24-18 6Z" fill="url(#pg)"/>`;
    [-14, -3, 8].forEach((q, i) => { o += `<rect x="12" y="${q - 6}" width="${27 - Math.abs(i - 1) * 3}" height="13" rx="6.5" fill="#eef4ff" stroke="#93a8d8" stroke-width="1.6"/>`; });
    o += `<path d="M-2-20Q10-36 22-27Q24-17 10-10Z" fill="#fff" stroke="#93a8d8" stroke-width="1.6"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${sc})">${o}</g>`;
  }
  // atlas naqshi: qirrali gullar qatori
  const atlas = `<pattern id="at" width="46" height="74" patternUnits="userSpaceOnUse"><rect width="46" height="74" fill="#7a1746"/><path d="M23 2l8 11-4 9 6 8-10 22-10-22 6-8-4-9z" fill="#f2b441"/><path d="M23 10l4 8-4 22-4-22z" fill="#fff0cf"/><path d="M0 34l7 10-4 9 5 6-8 15zM46 34l-7 10 4 9-5 6 8 15z" fill="#16907e"/><path d="M0 42l3 8-3 14zM46 42l-3 8 3 14z" fill="#9ce8d2"/><path d="M12 0v74M34 0v74" stroke="#4e0b31" stroke-width="1.5" opacity=".5"/></pattern>`;
  const defs = `<defs>${atlas}<radialGradient id="hg" cx=".35" cy=".3"><stop offset="0" stop-color="#f7d79b"/><stop offset=".55" stop-color="#c88b4b"/><stop offset="1" stop-color="#83502c"/></radialGradient>
<radialGradient id="pg" cx=".4" cy=".25"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9caee"/></radialGradient><radialGradient id="fg" cx=".42" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e3ecfd"/><stop offset="1" stop-color="#a9bce6"/></radialGradient>
<linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1d0418" stop-opacity=".55"/></linearGradient>
<radialGradient id="gl"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><radialGradient id="ir" cx=".5" cy=".6"><stop offset="0" stop-color="#ffcf5c"/><stop offset="1" stop-color="#b85c12"/></radialGradient></defs>`;
  const trim = (d, w = 15) => `<path d="${d}" fill="none" stroke="#f7efe0" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c9b99a" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1 9" opacity=".75"/>`;
  const boots = `<path d="M150 492h84v34q0 18-18 18h-80q-14 0-10-16 6-16 24-18zM370 492h-84v34q0 18 18 18h80q14 0 10-16-6-16-24-18z" fill="#3b2140"/><path d="M130 535h102M288 535h102" stroke="#f2b441" stroke-width="5"/>`;
  const robe = `<path id="rb" d="M176 268Q120 278 106 340Q88 430 92 506Q176 526 260 516Q344 526 428 506Q432 430 414 340Q400 278 344 268Z" fill="url(#at)"/><path d="M176 268Q120 278 106 340Q88 430 92 506Q176 526 260 516Q344 526 428 506Q432 430 414 340Q400 278 344 268Z" fill="url(#sh)"/>
<path d="M222 270L250 420L238 517H284L272 420L300 270Z" fill="#f1e6d2"/><path d="M260 300V515" stroke="#cbb796" stroke-width="3"/>${trim("M218 274Q240 350 247 414Q246 470 236 512")}${trim("M302 274Q280 350 273 414Q274 470 284 512")}${trim("M98 506Q176 524 236 514", 13)}${trim("M284 514Q344 524 422 506", 13)}
<path d="M101 396Q260 432 419 396L421 424Q260 462 99 424Z" fill="#12705f"/><path d="M101 402Q260 438 419 402M99 419Q260 457 421 419" stroke="#f2b441" stroke-width="3" fill="none"/><path d="M284 432L330 505 296 516 262 440Z" fill="#12705f"/><path d="M300 463l16-8M308 480l17-9M317 496l14-8" stroke="#f2b441" stroke-width="4"/><path d="M130 440Q122 470 124 500M172 444Q170 480 174 508M382 440Q392 470 390 500M346 444Q352 480 346 508" stroke="#3d0726" stroke-width="5" opacity=".35" fill="none"/>`;
  const sleeve = (d, cuff) => `<path d="${d}" fill="none" stroke="#4e0b31" stroke-width="70" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="url(#at)" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".1" transform="translate(-14 -4)"/>${trim(cuff, 18)}`;
  const lantern = `<circle cx="446" cy="462" r="73" fill="url(#gl)"/><path d="M446 398v20" stroke="#f2b441" stroke-width="5"/><path d="M420 430q26-30 52 0zM422 496h48l6 11h-60z" fill="#c9892f"/><rect x="424" y="430" width="44" height="66" rx="5" fill="#ffe7a8"/><path d="M446 484c-17-12-6-24 0-40 6 16 17 28 0 40z" fill="#ff8a3c"/><path d="M446 482c-8-6-3-13 0-21 3 8 8 15 0 21z" fill="#fff3c4"/><path d="M424 430v66M446 430v8M468 430v66M424 463h8M460 463h8" stroke="#9c6420" stroke-width="4"/>`;
  const armR = sleeve("M392 304Q432 340 442 368", "M418 386Q444 392 470 374") + lantern + paw(446, 400, 92, .95);
  const L = { down: sleeve("M128 304Q88 340 78 380", "M50 384Q74 404 104 398") + paw(74, 412, 96), up: sleeve("M128 304Q74 312 52 286", "M22 288Q40 262 74 258") + paw(42, 252, -98), heart: sleeve("M126 306Q88 366 124 388Q160 388 184 372", "M176 346Q192 368 196 396") + paw(212, 364, -14, 1.05) };
  // bosh
  const back = ruff(260, 192, 112, 96, 3, 30, 46, 13), mane = ruff(260, 268, 118, 34, 3, 26, 44, 12, a => Math.sin(a) < -.25);
  let beard = ""; for (let r = 0; r < 4; r++) for (let i = 0; i < 11 - r; i++) { const u = (i - (10 - r) / 2) / 5; beard += lock(260 + u * (62 - r * 6), 246 + r * 5 + Math.abs(u) * -14, Math.PI / 2 - u * .38, 88 - Math.abs(u) * 34 - r * 12, 10, tone(.45 + r * .14 - u * .12 + rn() * .1), u * -5); }
  let tuft = ""; for (let i = 0; i < 9; i++) tuft += lock(222 + i * 9.5, 134, Math.PI / 2 + (i - 4) * -.17, 27 - Math.abs(i - 4) * 2, 7, tone(.7 + rn() * .3));
  let cheek = ""; for (let i = 0; i < 7; i++) { const y = 186 + i * 9, k = tone(.6 + rn() * .25), k2 = tone(.4 + rn() * .25); cheek += lock(190 + i * 3, y, Math.PI - .5 - i * .1, 34, 8, k) + lock(330 - i * 3, y, .5 + i * .1, 34, 8, k2); }
  const ears = `<g fill="#cbd8f3">${lock(182, 206, Math.PI - .25, 52, 15, "#a9bce6")}${lock(182, 207, Math.PI - .25, 38, 8, "#f2b7b4")}${lock(338, 206, .25, 52, 15, "#93a8d8")}${lock(338, 207, .25, 38, 8, "#dc9ba3")}</g>`;
  const face = `<ellipse cx="260" cy="190" rx="80" ry="72" fill="url(#fg)"/>${cheek}`;
  const muzzle = `<ellipse cx="260" cy="224" rx="47" ry="31" fill="#fff"/><path d="M216 236Q260 266 304 236" fill="none" stroke="#c0cfee" stroke-width="4" opacity=".6"/><path d="M238 203Q260 192 282 203Q282 219 267 225Q260 228 253 225Q238 219 238 203Z" fill="#27325f"/><path d="M247 205q9-5 17-2" stroke="#8fa0d8" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M260 227v9" stroke="#27325f" stroke-width="4"/>`;
  const gir = [0, 1, 2, 3, 4].map(i => `<path transform="translate(${212 + i * 24} ${[104, 99, 97, 99, 104][i]})" d="M0 9C-9 1-5-9 3-8 10-7 9 1 3 0M0 9q6 2 9-4" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>`).join("");
  const doppi = `<path d="M194 126Q196 76 214 70Q260 56 306 70Q324 76 326 126Q260 104 194 126Z" fill="#101634"/><path d="M198 100Q204 76 216 72Q240 64 262 64Q222 74 212 118Z" fill="#fff" opacity=".08"/><path d="M194 128Q260 104 326 128L325 115Q260 92 195 115Z" fill="#c22a4d"/><path d="M196 121Q260 98 324 121" stroke="#f2b441" stroke-width="2.5" stroke-dasharray="6 5" fill="none"/>${gir}`;
  const horns = horn(0) + horn(1);
  return { defs, boots, robe, armR, L, back, mane, beard, tuft, ears, face, muzzle, doppi, horns };
})();
function momiq(mood = "happy", size = 260) {
  const eye = (x, px = 0, py = 0, r = 17) => `<g class="eye"><ellipse cx="${x}" cy="180" rx="${r}" ry="${r * 1.04}" fill="#fff" stroke="#27325f" stroke-width="2.5"/><circle cx="${x + px}" cy="${181 + py}" r="${r * .66}" fill="url(#ir)"/><circle cx="${x + px}" cy="${181 + py}" r="${r * .36}" fill="#151c3d"/><circle cx="${x + px + 4}" cy="${176 + py}" r="${r * .2}" fill="#fff"/></g>`;
  const eyes = (...a) => eye(222, ...a) + eye(298, ...a), st = `fill="none" stroke="#27325f" stroke-width="5.5" stroke-linecap="round"`;
  const arcs = up => [222, 298].map(x => `<path d="M${x - 16} ${up ? 186 : 180}q16 ${up ? -20 : 14} 32 0" ${st}/>`).join("");
  const heart = x => `<path transform="translate(${x} 180) scale(1.1)" d="M0 15C-24-2-13-19 0-7 13-19 24-2 0 15Z" fill="#d92e54"/>`;
  const smile = `<path d="M232 236Q260 258 288 236" ${st}/>`, open = h => `<path d="M230 235Q260 245 290 235Q290 ${235 + h} 260 ${235 + h}T230 235Z" fill="#5b1636"/><path d="M241 ${235 + h * .66}Q260 ${235 + h * .45} 279 ${235 + h * .66}Q272 ${234 + h} 260 ${234 + h}T241 ${235 + h * .66}Z" fill="#ff7d92"/><path d="M240 239q20 6 40 0l-2 7q-18 5-36 0z" fill="#fff"/>`;
  const M = {
    happy: [eyes(), smile, 0, 0], laugh: [arcs(1), open(38), -7, -7], wow: [eyes(0, 0, 21), `<ellipse cx="260" cy="249" rx="13" ry="16" fill="#5b1636"/>`, -15, -15],
    think: [eyes(6, -5), `<path d="M242 243q18-8 34 2" ${st}/>`, 5, -13], sleep: [arcs(0), `<ellipse cx="260" cy="246" rx="9" ry="7" fill="#5b1636"/><circle class="snot" cx="280" cy="222" r="11" fill="#bfe6ff" opacity=".85"/>`, 5, 5],
    love: [heart(222) + heart(298), open(32), -5, -5], sad: [eyes(-1, 4) + `<path d="M318 200q10 16 0 20-10-4 0-20z" fill="#5cb8f0"/>`, `<path d="M238 248q22-15 44 0" ${st}/>`, 0, 0],
    cool: [`<path d="M192 166h136l-5 24q-3 15-23 15t-25-17l-2-9h-26l-2 9q-5 17-25 17t-23-15z" fill="#151c3d"/><path d="M204 172h20l-13 23zM280 172h20l-13 23z" fill="#fff" opacity=".28"/>`, `<path d="M238 238q28 18 50-6" ${st}/>`, -5, -11],
    salom: [arcs(1), smile, -4, -4],
  }[mood];
  const brow = (x, dy, k) => [0, 1, 2, 3, 4].map(i => `<path d="M${x - 24 + i * 10} ${154 + dy + k * (i - 2) * 3 - (i === 2 ? 3 : 0)}q10-13 21-5q-7 14-21 5z" fill="${i % 2 ? "#b9caee" : "#9fb3e2"}" stroke="#6f86bd" stroke-width="1.2"/>`).join("");
  const s = mood === "sad" ? -1 : .4, arm = mood === "salom" ? "" : /laugh|wow|love/.test(mood) ? Mq.L.up : Mq.L.down;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 560" width="${size}" height="${size * 14 / 13}">${Mq.defs}<ellipse cx="260" cy="545" rx="170" ry="12" fill="#0a1128" opacity=".4"/>${Mq.boots}${Mq.robe}${arm}${Mq.armR}${Mq.mane}${Mq.back}${Mq.ears}${Mq.horns}${Mq.face}${Mq.beard}${Mq.muzzle}
<ellipse cx="202" cy="216" rx="15" ry="10" fill="#f0718b" opacity=".45"/><ellipse cx="318" cy="216" rx="15" ry="10" fill="#f0718b" opacity=".45"/>${M[0]}${M[1]}${brow(224, M[2], s)}${brow(298, M[3], -s)}${Mq.tuft}${Mq.doppi}${mood === "salom" ? Mq.L.heart : ""}</svg>`;
}
const momiqImg = {};
function loadMomiq() {
  return Promise.all(MOODS.map(m => new Promise(ok => {
    const i = new Image(); i.onload = i.onerror = ok; i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(momiq(m, 520)); momiqImg[m] = i;
  })));
}

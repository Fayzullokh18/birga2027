const $ = (s, r = document) => r.querySelector(s), main = $("#main");
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const btn = (txt, cls, fn) => { const b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; };
const icon = (n, s = 34) => { const i = el("img"); i.src = `img/${n}.webp`; i.width = i.height = s; i.alt = ""; return i; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// --- holat
const from = ((new URLSearchParams(location.search).get("d") || "").match(/^[a-z0-9]{10}$/) || [""])[0], KEY = "yy27" + from;
const rand = n => Array.from({ length: n }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.random() * 36 | 0]).join("");
let S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
if (!S.id) S = { id: rand(16), a: {}, x: {}, step: 0, phase: "chat", best: 0 };
if (!S.ref) S.ref = rand(10);
if (!S.a.promise) S.step = Math.min(S.step, QUESTIONS.length - 1); // savollar soni o‘zgarsa ham oxirgisi qolib ketmasin
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
let me = {}, set = {}, top20 = [];
// HOST: qahramon kimning nomidan gapiradi. Asosiy havolada Fayzulloh, zanjir havolasida uni yuborgan do‘st.
let HOST = from ? CHAR : "Fayzulloh";

// --- jadval bilan aloqa
async function call(q, body) {
  if (!BACKEND) return null;
  const r = await fetch(BACKEND + q, body ? { method: "POST", body: JSON.stringify(body) } : {}); return r.json();
}
let saveT, dirty = false;
function save(now) { store(); dirty = true; clearTimeout(saveT); saveT = setTimeout(push, now ? 0 : 2500); }
const payload = () => ({ ...S.a, from, ref: S.ref, extra: Object.entries(S.x).map(([k, v]) => `${k}: ${v}`).join("; ") });
async function push(n = 0) {
  if (!dirty) return; dirty = false;
  const a = payload();
  try { await call("", { type: "save", id: S.id, answers: a }); } catch (e) { dirty = true; if (n < 4) setTimeout(() => push(n + 1), 3000 * (n + 1)); }
}
addEventListener("visibilitychange", () => { if (document.hidden && dirty && BACKEND) { dirty = false; navigator.sendBeacon(BACKEND, JSON.stringify({ type: "save", id: S.id, answers: payload() })); } });
const init = Promise.race([call("?d=" + from), wait(7000)]).then(d => { if (d && d.ok) { me = d.me; set = d.set; if (from && d.host) HOST = d.host; top20 = d.top; } Sound.setup(set); }).catch(() => { });

// --- Qahramon kayfiyati
let idleT, curMood;
function mood(m) { if (m !== curMood) { curMood = m; $("#momiq").innerHTML = momiq(m); } $("#momiq").className = "m-" + m; clearTimeout(idleT); idleT = setTimeout(() => { if (!document.body.classList.contains("quiet") && !document.body.classList.contains("gate")) mood("sleep"); }, 28000); }
addEventListener("pointerdown", () => { if (curMood === "sleep") mood("wow"); });

// --- teskari sanoq
const cnt = $("#count"); let party = false;
function tick() {
  let d = Math.floor((NEW_YEAR - Date.now()) / 1000);
  if (d <= 0) { if (!party) { party = true; cnt.innerHTML = ""; cnt.append(el("b", "hb", "2027 kirib keldi!")); document.body.classList.add("newyear"); Scene.show(d > -120 ? 14 : 4); } return; }
  const p = [[d / 86400 | 0, "kun"], [d / 3600 % 24 | 0, "soat"], [d / 60 % 60 | 0, "daqiqa"], [d % 60, "soniya"]].filter((x, i) => i || x[0]);
  if (cnt.childElementCount !== p.length + 1) { cnt.innerHTML = ""; cnt.append(el("p", "", "2027-yilgacha")); p.forEach(() => { const s = el("span"); s.append(el("b"), el("i")); cnt.append(s); }); }
  p.forEach((x, i) => { const s = cnt.children[i + 1]; s.firstChild.textContent = String(x[0]).padStart(2, "0"); s.lastChild.textContent = x[1]; });
}
tick(); setInterval(tick, 1000);
setInterval(() => { if (party && !document.hidden && !document.body.classList.contains("quiet")) Scene.boom(); }, 2600);

// --- klaviatura ochilganda sahna yig‘iladi
if (window.visualViewport) { const f = () => { const v = visualViewport; document.documentElement.style.setProperty("--vh", v.height + "px"); document.body.classList.toggle("kb", v.height < screen.height * .62 && innerWidth < 900 && /INPUT/.test(document.activeElement.tagName)); }; visualViewport.addEventListener("resize", f); f(); }

// --- kirish
function gate() {
  document.body.className = "gate" + (party ? " newyear" : ""); mood("salom"); main.innerHTML = "";
  const c = el("div", "hello"); const h = el("h1", "", "Assalomu alaykum!"); const p = el("p", "lead", "");
  const hi = () => { p.textContent = `Kamina do‘stingiz ${HOST}. Qishda shunaqa ${CHAR}ga aylanib qolaman. Keling, siz bilan biroz suhbatlashamiz: oxirida sizni sovg‘a va sirli xat kutyapti.`; }; hi(); init.then(hi);
  const back = S.step > 0;
  c.append(h, p, btn(back ? "Davom etamiz" : "Suhbatni boshlash", "cta", async () => { Sound.play(S.phase === "chat" ? 1 : 2); mood("love"); document.body.className = party ? "newyear" : ""; Scene.boom(innerWidth / 2, innerHeight / 3); await init; Sound.setup(set); go(); }), el("p", "note", from ? "Javoblaringizni faqat sayt egasi Fayzulloh Narzullayev ko‘radi, sizga havola yuborgan do‘stingiz ko‘rmaydi. O‘yin reytingida ismingiz va ochkongiz hammaga ko‘rinadi." : "Javoblaringizni faqat Fayzulloh ko‘radi. O‘yin reytingida esa ismingiz va ochkongiz hammaga ko‘rinadi."));
  main.append(c); Scene.progress(back ? S.step / QUESTIONS.length : 0);
}
const PH = { chat, gift, letter: letterScreen, promise, video, share, hub };
function go(p) { if (p) { S.phase = p; save(); } document.body.classList.remove("quiet"); main.innerHTML = ""; main.scrollTop = 0; scrollTo(0, 0); (PH[S.phase] || chat)(); }

// --- suhbat
let log, dock;
function chatUI() { log = el("div", "log"); log.setAttribute("aria-live", "polite"); dock = el("div", "dock"); main.append(log, dock); }
const down = () => log.scrollTo({ top: 1e6, behavior: calm ? "auto" : "smooth" });
async function say(t, m) { const b = el("div", "msg them"); b.append(el("span", "dots", "• • •")); log.append(b); down(); await wait(Math.min(1100, 350 + t.length * 7)); b.textContent = t; if (m) mood(m); Sound.fx("pop"); down(); }
function mine(t) { log.append(el("div", "msg me", t)); down(); }
const res = (v, a) => typeof v === "function" ? v(a) : v;

function ask(q, a) {
  return new Promise(ok => {
    dock.innerHTML = ""; const done = v => { dock.innerHTML = ""; mine(v); ok(v); };
    const text = (ph, max) => { const f = el("form", "row"), i = el("input"); i.placeholder = ph; i.maxLength = max || 80; i.setAttribute("aria-label", ph); i.autocomplete = "off"; i.enterKeyHint = "send"; const b = el("button", "send", "Yuborish"); f.append(i, b); f.onsubmit = e => { e.preventDefault(); const v = i.value.trim().replace(/\s+/g, " "); if (v.length < 2) { i.focus(); return; } i.blur(); done(v); }; return f; };
    const chips = (opts, pick) => { const w = el("div", "chips"); opts.forEach(x => { const b = btn(null, "chip", () => pick(x, b)); if (x.img) b.append(icon(x.img)); b.append(el("span", "", x.v)); w.append(b); }); return w; };
    if (q.type === "text") { const f = text(q.ph, q.max); dock.append(f); }
    if (q.type === "one") dock.append(chips(res(q.opts, a), x => { if (x.v === q.other) { dock.innerHTML = ""; const f = text(q.k === "country" ? "Davlat nomi" : "O‘z so‘zingiz bilan", 80); dock.append(f); f.firstChild.focus(); } else done(x.v); }));
    if (q.type === "many") { const sel = new Set(), b = btn("Tayyor", "send wide", () => sel.size && done([...sel].join(", "))); b.disabled = true; dock.append(chips(q.opts, (x, c) => { sel.has(x.v) ? sel.delete(x.v) : sel.add(x.v); c.classList.toggle("sel", sel.has(x.v)); c.setAttribute("aria-pressed", sel.has(x.v)); b.disabled = !sel.size; b.textContent = sel.size ? `Tayyor (${sel.size})` : "Tayyor"; Sound.fx("pop"); }), b); }
    if (q.type === "date") {
      const f = el("form", "row date"), mk = (l, list) => { const s = el("select"); s.setAttribute("aria-label", l); s.append(new Option(l, "")); list.forEach(([t, v]) => s.append(new Option(t, v))); f.append(s); return s; };
      const dd = mk("Kun", Array.from({ length: 31 }, (_, i) => [i + 1, i + 1])), mm = mk("Oy", "yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr".split(" ").map((x, i) => [x, i + 1])), yy = mk("Yil", Array.from({ length: 70 }, (_, i) => [2021 - i, 2021 - i]));
      f.append(el("button", "send", "Yuborish")); f.onsubmit = e => { e.preventDefault(); const D = +dd.value, M = +mm.value, Y = +yy.value, t = new Date(Y, M - 1, D); if (!D || !M || !Y || t.getDate() !== D) { f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake"); return; } dock.innerHTML = ""; mine(`${D}-${mm.selectedOptions[0].text}, ${Y}`); ok(`${Y}-${String(M).padStart(2, 0)}-${String(D).padStart(2, 0)}`); }; dock.append(f);
    }
    if (q.type === "runaway") {
      const w = el("div", "run"), y = btn(q.yes, "cta", () => done(q.yes)), n = btn(q.no, "no", null); let k = 0; const T = ["Yo‘q", "Tutolmaysiz!", "Bu yoqda!", "Sekinsiz-ku", "Yana bir urinib ko‘ring", "Charchadim..."];
      const run = e => { e.preventDefault(); k++; mood(["wow", "laugh"][k % 2]); Sound.fx("pop"); if (k >= 6) { n.textContent = q.yes; n.className = "cta"; n.style.transform = ""; n.onpointerdown = n.onpointerenter = null; n.onclick = null; setTimeout(() => n.onclick = () => done(q.yes), 450); return; } n.textContent = T[k]; const r = w.getBoundingClientRect(); n.style.transform = `translate(${(Math.random() - .5) * (r.width - 190)}px,${(k % 2 ? -1 : 1) * (18 + Math.random() * 30)}px) rotate(${(Math.random() - .5) * 26}deg)`; };
      n.onpointerdown = run; n.onpointerenter = e => e.pointerType === "mouse" && run(e); n.onclick = e => { if (e.detail === 0 && k < 6) run(e); }; w.append(y, n); dock.append(w);
    }
    if (q.skip) dock.append(btn(SKIP, "skip", () => { dock.innerHTML = ""; mine(SKIP); ok(SKIP); }));
    down(); const i = $("input", dock); if (i && innerWidth >= 900) i.focus(); requestAnimationFrame(down);
  });
}
async function chat() {
  chatUI(); const a = S.a;
  if (S.step) await say(`${first(a)}, qaytib keldingiz! To‘xtagan joyimizdan davom etamiz.`, "love");
  while (S.step < QUESTIONS.length) {
    const q = QUESTIONS[S.step]; if (q.when && !q.when(a)) { a[q.k] = ""; S.step++; continue; }
    if (q.k === "gave") await say("Yarmidan o‘tdik, chiroqlar ham yonib boryapti. Ko‘ryapsizmi?", "happy");
    await say(res(q.q, a), "think"); a[q.k] = await ask(q, a); if (!log.isConnected) return;
    const [t, m] = q.r(a, me); S.step++; save(); Scene.progress(S.step / QUESTIONS.length); await say(t, m); await wait(650);
  }
  Scene.progress(1); Scene.show(5); Sound.fx("win"); save(true);
  await say(`${first(a)}, hamma chiroqlar yondi! Endi sovg‘a vaqti.`, "love");
  dock.append(btn("Sovg‘alarni ko‘rsat", "cta", () => { Sound.play(2); go("gift"); }));  down();
}

// --- sovg‘a
const page = (h, p) => { const s = el("section", "page"); s.append(el("h2", "", h)); if (p) s.append(el("p", "lead", p)); main.append(s); return s; };
async function gift() {
  if (S.gift) return giftOpen(S.gift, true);
  mood("think"); const s = page("Uchta quti, bitta tanlov", "Avval har birining qiymatini aytaman. Ichida nima borligini esa yo‘q."), G = gifts(S.a).map(g => [Math.random(), g]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const w = el("div", "boxes"); s.append(w); const B = G.map((g, i) => { const b = btn(null, "box b" + i, null); b.disabled = true; b.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><g class="lid"><rect x="8" y="30" width="84" height="18" rx="4"/><path class="rib" d="M43 30h14v18H43z"/><path class="bow" d="M50 30C20 28 20 4 34 8c10 3 14 14 16 22 2-8 6-19 16-22 14-4 14 20-16 22z"/></g><rect x="14" y="48" width="72" height="46" rx="4"/><path class="rib" d="M43 48h14v46H43z"/></svg>`; b.append(el("span", "tag", "?")); w.append(b); return b; });
  for (let i = 0; i < 3; i++) { await wait(calm ? 400 : 1100); if (!w.isConnected) return; B[i].classList.add("tell"); $(".tag", B[i]).textContent = G[i].tag; Sound.fx("ding"); }
  await wait(600); s.append(el("p", "lead", "Qaysi birini ochamiz? Ikkinchi imkoniyat bo‘lmaydi.")); mood("wow");
  B.forEach((b, i) => { b.disabled = false; b.onclick = async () => { B.forEach(x => { x.disabled = true; if (x !== b) x.classList.add("gone"); }); b.classList.add("shaking"); await wait(calm ? 300 : 1700); S.gift = G[i]; S.a.gift = G[i].t; save(true); main.innerHTML = ""; giftOpen(G[i]); }; });
}
function giftOpen(g, again) {
  mood("love"); if (!again) { Scene.show(6); Sound.fx("win"); }
  const s = page(g.t), c = el("div", "won"); c.append(icon(g.img, 150)); s.prepend(c); s.append(el("p", "lead", g.d)); const b = el("div", "bonus"); b.append(icon("scroll", 44), el("p", "", `Ustiga qo‘shimcha: ${g.bonus}.`)); s.append(b, el("p", "note", "Skrinshot qilib qo‘ying: bu sovg‘aning muddati yo‘q."), btn("Yana bir narsa bor...", "cta", () => go("letter")));
}

// --- xat
async function letterScreen() {
  mood("happy"); const s = page("Sizga xat bor", "Muhrini bosing."); const e = btn(null, "env", null); e.setAttribute("aria-label", "Xatni ochish"); e.innerHTML = `<svg viewBox="0 0 300 200" aria-hidden="true"><rect width="300" height="200" rx="10" fill="#f3dcc0"/><path d="M0 196L118 96M300 196L182 96" stroke="#d9b48c" stroke-width="3"/><path class="flap" d="M4 6h292L150 122z" fill="#e9c69d" stroke="#d9b48c" stroke-width="3"/><g class="seal"><circle cx="150" cy="112" r="27" fill="#b8223f"/><circle cx="150" cy="112" r="20" fill="none" stroke="#ff9aaa" stroke-width="2"/><text x="150" y="122" text-anchor="middle" font-family="Yeseva One" font-size="27" fill="#ffd3da"></text></g></svg>`; $("text", e).textContent = HOST[0]; s.append(e);
  e.onclick = async () => { e.disabled = true; e.classList.add("open"); Sound.fx("ding"); await wait(calm ? 200 : 1100); mood("love"); e.remove(); $(".lead", s).remove(); const p = el("article", "paper"); p.append(el("p", "", wish(S.a)), el("p", "sig", `Do‘stingiz ${HOST}`)); s.append(p); s.append(btn("Va’dani imzolaymiz", "cta", () => go("promise"))); Scene.show(3); };
}

// --- va’da
function promise() {
  mood("cool"); const s = page("2027-yil shartnomasi"), p = el("article", "paper deed"); const row = (a, b) => { const r = el("div", "sign"); r.append(el("span", a, b[0]), el("small", "", b[1])); return r; };
  p.append(el("p", "", `Men, ${S.a.name}, ${CHAR} guvohligida 2027-yil uchun va’da beraman:`), el("p", "big", `“${S.a.promise}”`), el("p", "", "Va’da buzilsa, aybdor barcha do‘stlariga osh damlab beradi. Shartnoma kulgi bilan kuchga kiradi."));
  const f = el("div", "signs"), m = row("hand", [first(S.a), "Va’da beruvchi"]), y = row("fay", from ? [HOST, `Guvoh: ${HOST}`] : ["Narzullayev", "Guvoh: F. Narzullayev"]); m.classList.add("wait"); y.classList.add("wait");
  y.insertAdjacentHTML("afterbegin", `<svg class="swash" viewBox="0 0 200 60" aria-hidden="true"><path pathLength="1" d="M22 40C2 30 4 8 22 10S34 44 60 48 150 42 194 34C160 42 110 50 96 57"/></svg>`); f.append(m, y); p.append(f); s.append(p);
  const b = btn("Imzo qo‘yaman", "cta", async () => { b.remove(); m.classList.remove("wait"); Sound.fx("pop"); await wait(900); y.classList.remove("wait"); await wait(calm ? 100 : 1300); p.classList.add("stamped"); p.append(el("div", "stamp", "2027 tasdiqlandi")); Sound.fx("bad"); mood("laugh"); await wait(500); s.append(btn("2026 sarhisobini ko‘rish", "cta", () => go("video"))); s.lastChild.scrollIntoView({ behavior: "smooth", block: "end" }); }); s.append(b);
}

// --- video
let vblob;
function video() {
  document.body.classList.add("quiet"); mood("love"); Sound.play(2, true); const s = el("section", "page vid"), cv = el("canvas"), bar = el("div", "bar"); cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "2026 sarhisobi videosi"); s.append(cv, bar); main.append(s);
  const note = el("p", "note", "Videongiz tayyorlanmoqda, oxirigacha tomosha qiling."); bar.append(note); const next = btn(S.shared ? "O‘yin va boshqalar" : "Davomi bor", "ghost", () => { v.stop(); go(S.shared ? "hub" : "share"); }); bar.append(next);
  const v = playVideo(cv, S.a, me, b => {
    if (!cv.isConnected) return; vblob = b; note.remove(); Scene.show(6); const r = el("div", "row"); 
    if (b && b.size) { const ext = b.type.includes("mp4") ? "mp4" : "webm", file = new File([b], `2026-sarhisobi.${ext}`, { type: b.type }); const sh = navigator.canShare && navigator.canShare({ files: [file] }); r.append(btn(sh ? "Saqlash yoki ulashish" : "Yuklab olish", "send", async () => { if (sh) { try { await navigator.share({ files: [file] }); } catch (e) { } } else { const l = el("a"); l.href = URL.createObjectURL(b); l.download = file.name; l.click(); } })); }
    r.append(btn("Qayta ko‘rish", "ghost", () => go("video"))); bar.prepend(r); next.className = "cta";
  });
}

// --- zanjir: har kim o‘z havolasini tarqatadi
function share() {
  mood("cool"); S.shared = true; save(true); const n = first(S.a), mos = S.a.gender === "Qiz bola", kim = mos ? ISM_QIZ : ISM_BOLA, url = location.origin + location.pathname.replace(/[^/]*$/, "") + (mos ? "qiz.html" : "") + "?d=" + S.ref, txt = `${kim} mening nomimdan sizga bir nechta savol bermoqchi. Oxirida sovg‘a ham bor!`;
  const s = page("Endi navbat sizda!", `${n}, bu sizning shaxsiy havolangiz. Uni ochgan do‘stlaringiz bilan ${kim} sizning nomingizdan gaplashadi: “Kamina do‘stingiz ${n}...”`);
  const f = el("div", "link"); f.append(el("span", "", url.replace(/^https?:\/\//, ""))); s.append(f);
  const c = btn("Nusxa olish", "send", async () => { try { await navigator.clipboard.writeText(url); } catch (e) { const r = document.createRange(); r.selectNodeContents(f); getSelection().removeAllRanges(); getSelection().addRange(r); document.execCommand("copy"); } c.textContent = "Nusxalandi"; Sound.fx("ding"); }); f.append(c);
  const t = el("a", "cta", "Telegramda yuborish"); t.href = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(txt)}`; t.target = "_blank"; t.rel = "noopener"; s.append(t);
  if (navigator.share) s.append(btn("Boshqa joyda ulashish", "ghost", () => navigator.share({ text: txt, url }).catch(() => { })));
  s.append(el("p", "note", "Do‘stlaringiz hazillarda ismingizni, oilada nechanchi farzandligingizni, qiziqishlaringiz va tanlovlaringizni bilib oladi. Tug‘ilgan sanangiz va manzilingiz ularga ko‘rinmaydi."), btn("O‘yin va boshqalar", "ghost", () => go("hub")));
}

// --- markaz
const safe = u => /^https:\/\/[^\s"<>]+$/.test(u || "") ? u : null;
function hub() {
  mood("happy"); const s = page(`${first(S.a)}, bu yerda bemalol yuring`, "Hech biri majburiy emas, lekin hammasi qiziq."), g = el("div", "cards"); s.append(g);
  const card = (img, t, d, fn, cls = "") => { const b = fn.href ? el("a", "card " + cls) : btn(null, "card " + cls, fn); if (fn.href) { b.href = fn.href; b.target = "_blank"; b.rel = "noopener"; } const x = el("div"); x.append(el("b", "", t), el("span", "", d)); b.append(icon(img, 62), x); g.append(b); };
  card("wrapped-gift", "Sovg‘a yomg‘iri", S.best ? `Rekordingiz: ${S.best}. Yangilaymizmi?` : "30 soniyalik o‘yin va do‘stlar reytingi", game, "hot");
  card("love-letter", "Do‘stlarimga yuboraman", `${S.a.gender === "Qiz bola" ? ISM_QIZ : ISM_BOLA} endi sizning nomingizdan gaplashadi`, () => go("share"));
  const left = EXTRA.filter(q => !S.x[q.k]).length; card("soccer-ball", "Qo‘shimcha savollar", left ? "Barsami, Realmi? BMWmi, Mersmi?" : "Hammasiga javob berdingiz", extra);
  if (quizSet().length >= 3) card("thinking-face", "Meni qanchalik bilasiz?", S.a.friendship ? `Do‘stlik foizi: ${S.a.friendship}` : "Do‘stlik foizingizni o‘lchaymiz", quiz);
  card("clapper-board", "2026 sarhisobi", "Videongizni qayta ko‘ring", () => go("video"));
  const tg = safe(set.telegram), yt = safe(set.youtube); if (tg) card("speech-balloon", "Hammamiz bir guruhda", "Telegram guruhiga qo‘shiling", { href: tg }); if (yt) card("rocket", "Try Again", "YouTube kanalimizga kirib ko‘ring", { href: yt });
}
const home = s => s.append(btn("Orqaga", "ghost", () => go("hub")));

async function extra() {
  main.innerHTML = ""; chatUI(); const Q = EXTRA.filter(q => !S.x[q.k]); let stop = false;
  if (!Q.length) await say("Hammasiga javob bergansiz, savollarim tugadi!", "laugh");
  for (const q of Q) { await say(q.q, "think"); if (!log.isConnected) return; const p = ask({ type: "one", opts: q.opts }, S.a); dock.append(btn("Yetar, orqaga", "skip", () => go("hub"))); const v = await p; S.x[q.k] = v; save(); const [t, m] = extraReact(q, v, me); await say(t, m); await wait(500); }
  if (!log.isConnected) return; if (Q.length) await say("Tamom! Endi sizni ancha yaxshi bilaman.", "love"); dock.append(btn("Orqaga", "cta", () => go("hub")));
}

const quizSet = () => { const L = EXTRA.filter(q => q.opts.some(x => same(x.v, me[q.k]))).map(q => ({ q: `${HOST} nimani tanlaydi? ${q.q}`, opts: q.opts, ok: q.opts.find(x => same(x.v, me[q.k])).v })); const k = num(me.farzand); if (k) L.push({ q: `${HOST}lar oilada nechta farzand?`, opts: [...new Set([k, k + 1, k > 1 ? k - 1 : k + 2, k + 3])].sort((a, b) => a - b).map(x => o(String(x))), ok: String(k) }); if (me.viloyat && REGIONS.some(r => same(r, me.viloyat))) { const R = REGIONS.filter(r => !same(r, me.viloyat)).sort(() => Math.random() - .5).slice(0, 3); L.push({ q: `${HOST} qayerlik?`, opts: [...R, me.viloyat].sort().map(x => o(x)), ok: me.viloyat }); } return L; };
async function quiz() {
  main.innerHTML = ""; chatUI(); const Q = quizSet().sort(() => Math.random() - .5).slice(0, 7); let n = 0; await say("Endi rollar almashdi: savollar men haqimda. Do‘stligimiz sinovda!", "cool");
  for (const q of Q) { await say(q.q, "think"); if (!log.isConnected) return; const v = await ask({ type: "one", opts: q.opts }, S.a), r = v === q.ok; n += r; Sound.fx(r ? "ding" : "bad"); await say(r ? "To‘g‘ri! Yuragim iliq bo‘lib ketdi." : `Voy... To‘g‘ri javob: ${q.ok}. Mayli, hech kimga aytmayman.`, r ? "love" : "sad"); }
  if (!log.isConnected) return; const p = Math.round(n / Q.length * 100); S.a.friendship = p + "%"; save(true); if (p > 60) Scene.show(5);
  await say(`Do‘stlik foizi: ${p}%. ${p === 100 ? "Siz mening kundaligimni o‘qiganmisiz?" : p > 60 ? "Haqiqiy do‘st! Choy mendan." : p > 30 ? "Yomon emas, lekin ko‘proq uchrashib turishimiz kerak." : "Qayta tanishamiz: men ${HOST}, xursandman!"}`, p > 60 ? "love" : p > 30 ? "laugh" : "sad"); dock.append(btn("Orqaga", "cta", () => go("hub")));
}

function board(s, mineId) { const w = el("div", "board"); w.append(el("h3", "", "Do‘stlar reytingi")); const ol = el("ol"); if (!top20.length) w.append(el("p", "note", BACKEND ? "Hali hech kim o‘ynamadi. Birinchi bo‘ling!" : "Reyting tez orada ulanadi.")); top20.forEach((t, i) => { const l = el("li", t.id === mineId ? "you" : ""); l.append(el("i", "", String(i + 1)), el("span", "", t.name), el("b", "", String(t.score))); ol.append(l); }); w.append(ol); s.append(w); }
function game() {
  main.innerHTML = ""; const id = S.id.slice(-6), s = page("Sovg‘a yomg‘iri", `Barmog‘ingiz bilan ${CHAR}ni suring va sovg‘alarni qopga yig‘ing.`); const r = el("ul", "rules"); [["wrapped-gift", "Sovg‘a, +10"], ["chocolate-bar", "Shokolad, +15"], ["star", "Yulduz, +30"], ["alarm-clock", "Vaqt, +3 soniya"], ["bomb", "Bomba, −20"]].forEach(x => { const l = el("li"); l.append(icon(x[0], 40), el("span", "", x[1])); r.append(l); }); s.append(r, el("p", "note", "Ketma-ket 5 ta tutsangiz, ochkolar ×2, keyin ×3... ×5 gacha ko‘payadi."), btn("O‘yinni boshlash", "cta", play)); board(s, id); home(s);
  function play() {
    main.innerHTML = ""; document.body.classList.add("quiet", "playing"); const g = el("div", "game"), h = el("div", "hud"), cv = el("canvas"), A = el("b", "", "0"), M = el("b", "mul", "×1"), T = el("b", "", "30"); h.append(A, M, T); g.append(h, cv); main.append(g);
    startGame(cv, (x, t, m) => { A.textContent = x; T.textContent = t; T.classList.toggle("low", t <= 5); M.textContent = "×" + m; M.classList.toggle("up", m > 1); }, async (x, c) => {
      document.body.classList.remove("quiet", "playing"); main.innerHTML = ""; const rec = x > (S.best || 0); if (rec) { S.best = x; store(); Scene.show(5); Sound.fx("win"); } mood(rec ? "love" : "laugh");
      const s = page(`${x} ochko`, `${rec ? "Yangi rekord!" : `Rekordingiz: ${S.best}.`} Eng uzun ketma-ketlik: ${c} ta.`); s.append(btn("Yana o‘ynayman", "cta", play)); const hold = el("div"); s.append(hold); home(s);
      try { const d = await call("", { type: "score", id: S.id, name: (S.a.name || "Do‘st").slice(0, 24), score: x }); if (d && d.top) top20 = d.top; } catch (e) { hold.append(el("p", "note", "Reytingga ulanib bo‘lmadi, rekordingiz telefoningizda saqlandi.")); } board(hold, id);
    });
  }
}

$("#momiq").setAttribute("aria-label", CHAR); loadMomiq(); gate();

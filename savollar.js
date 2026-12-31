// Savollar va hazil javoblar. me = Fayzullohning "Men haqimda" varag‘idagi ma’lumotlari; bo‘sh bo‘lsa, hazil usiz ham ishlaydi.
const num = v => { const n = parseInt(v, 10); return n > 0 ? n : null; };
const same = (a, b) => a && b && String(a).toLowerCase().replace(/[^a-z0-9]/g, "") === String(b).toLowerCase().replace(/[^a-z0-9]/g, "");
const first = a => { const p = (a.name || "Do‘stim").trim().split(/\s+/); return p[0] || "Do‘stim"; };
const SKIP = "Aytmayman";
const MUCHAL = ["Sichqon", "Sigir", "Yo‘lbars", "Quyon", "Baliq", "Ilon", "Ot", "Qo‘y", "Maymun", "Tovuq", "It", "To‘ng‘iz"];
const yearOf = a => num((a.birth || "").slice(0, 4));
const ageOf = a => yearOf(a) ? 2026 - yearOf(a) : null;
const adult = a => (ageOf(a) || 0) >= 18;
const REGIONS = ["Toshkent shahri", "Toshkent viloyati", "Andijon", "Buxoro", "Farg‘ona", "Jizzax", "Xorazm", "Namangan", "Navoiy", "Qashqadaryo", "Samarqand", "Sirdaryo", "Surxondaryo", "Qoraqalpog‘iston"];
const o = (v, img) => ({ v, img });

// Suhbat bo‘limlari: nomi va Ayiqpolvonning kirish gapi
const PARTS = [{ t: "Tanishuv" }, { t: "Oila va hayot", intro: "Tanishib oldik! Endi oilangiz va hayotingiz haqida." }, { t: "Did va qiziqishlar", intro: "Endi tezkor o‘yin: o‘ylab o‘tirmang, bittasini tanlang!" }, { t: "2026-yil", intro: "Yarmidan ko‘pi ortda qoldi. Endi 2026-yilni bir eslaymiz." }, { t: "2027-yil", intro: "Oxirgi bo‘lim! Eshik ortida 2027 turibdi." }];
// Did savollari: me[k] to‘ldirilgan bo‘lsa, havola egasining tanlovi ham aytiladi
function taste(k, a, me) {
  const v = a[k], w = me[k];
  if (!w) return [["Yozib oldim. Bu tanlov sud qilinmaydi.", "Hm, qiziq tanlov!", "Shunday deb o‘ylagandim."][k.length % 3], "happy"];
  if (/ ham, /.test(w)) return [`Men tanlay olmadim: ${w.toLowerCase()}! Ochko‘zman, bilaman.`, "laugh"];
  if (k === "telefon" && same(w, "Redmi") && !same(v, "Redmi")) return ["Hurmat qilaman, lekin Redmiga yetadigani yo‘q. Bu mavzuda bahslashmayman!", "cool"];
  return same(v, w) ? [`Men ham ${w}! Qo‘l tashlang!`, "love"] : [`Men-ku ${w} tomondaman. Do‘stligimiz sinovdan o‘tyapti...`, "wow"];
}

const QUESTIONS = [
  { k: "name", p: 0, type: "text", ph: "Ism va familiya", q: "Avval tanishib olaylik. Ism-familiyangiz nima?", max: 60,
    r: a => [`${first(a)}! Shu ismni eshitsam, archaning chiroqlari o‘zi yonib ketadi.`, "love"] },
  { k: "gender", p: 0, type: "one", q: "Hazillarni to‘g‘ri tanlashim uchun ayting: siz...", opts: [o("Yigit kishi"), o("Qiz bola")],
    r: a => a.gender === "Qiz bola" ? ["Tushunarli, demak bugun hazillarim odobli bo‘ladi. Harakat qilaman.", "happy"] : ["Zo‘r, unda ayamasdan hazil qilaveraman!", "laugh"] },
  { k: "birth", p: 0, type: "date", q: a => `${first(a)}, tug‘ilgan kuningiz qachon? Tabriklashni unutmaslik uchun so‘rayapman.`,
    r: (a, me) => {
      const y = yearOf(a), my = num(me.yil); if (!y) return ["Sir saqlaysizmi? Mayli, unda sizni 18 yosh deb yozib qo‘ydim.", "cool"];
      const m = MUCHAL[(y - 2008 + 120) % 12], tail = `Muchalingiz ${m} ekan.`;
      if (!my) return [`${tail} 2026 Ot yili edi, 2027 esa Qo‘y yili. ${m === "Qo‘y" ? "Demak, kelasi yil sizniki!" : "Qo‘y bilan chiqisha olasizmi?"}`, "happy"];
      const d = y - my;
      if (d === 0) return [`Voy, tengdosh ekanmiz-ku! Unda kim kattaligini oyiga qarab hal qilamiz. ${tail}`, "love"];
      if (d > 0) return [`He-he, mendan ${d} yosh kichkina ekansiz! ${d > 5 ? "Choyni kim quyishi ma’lum bo‘ldi." : "Farqi kam, lekin aka bari bir men."} ${tail}`, "laugh"];
      return [`O‘ho‘, mendan ${-d} yosh katta ekansiz! Darrov o‘rnimdan turib salom berdim. ${tail}`, "wow"];
    } },
  { k: "country", p: 0, type: "one", q: "Hozir qaysi davlatdansiz?", opts: [o("O‘zbekiston", "house"), o("Qozog‘iston"), o("Rossiya"), o("Turkiya"), o("Janubiy Koreya"), o("Boshqa davlat", "airplane")], other: "Boshqa davlat",
    r: a => a.country === "O‘zbekiston" ? ["O‘zimizniki! Demak, osh nima ekanini tushuntirib o‘tirmayman.", "happy"] : a.country === SKIP ? ["Josusmisiz deyman... Mayli, so‘ramadim.", "think"] : [`${a.country}! Uzoqda bo‘lsangiz ham, salom yetib bordimi?`, "wow"] },
  { k: "region", p: 0, type: "one", when: a => a.country === "O‘zbekiston", q: "Qaysi viloyatdan?", opts: REGIONS.map(x => o(x)),
    r: (a, me) => me.viloyat ? (same(a.region, me.viloyat) ? [`Men ham ${me.viloyat}danman! Yerdosh ekanmiz, bir choynak choy bor.`, "love"] : a.region === SKIP ? ["Xo‘p, xaritadan o‘zim qidiraman.", "think"] : [`Men esa ${me.viloyat}danman. Orada yo‘l bor, lekin do‘stlikka to‘siq yo‘q.`, "happy"])
      : a.region === SKIP ? ["Xo‘p, xaritadan o‘zim qidiraman.", "think"] : [`${a.region}ning havosidan bo‘lsa kerak, gapingiz shirin.`, "happy"] },
  { k: "district", p: 0, type: "text", when: a => a.region && a.region !== SKIP, q: "Tuman yoki shahringiz-chi?", ph: "Masalan: G‘ijduvon", max: 40,
    r: (a, me) => same(a.district, me.tuman) ? ["To‘xtang, bitta tumandanmiz-ku! Qo‘shni, tuz bormi?", "wow"] : ["Yozib oldim. Mehmonga borsam, xaritadan adashmayman.", "cool"] },
  { k: "kids", p: 1, type: "one", q: "Oilada nechta farzandsiz?", opts: ["1", "2", "3", "4", "5", "6", "7 va undan ko‘p"].map(x => o(x)),
    r: (a, me) => { const n = num(a.kids), m = num(me.farzand); const s = n === 1 ? "Yagona! Demak, televizor pulti doim sizda." : n >= 5 ? "Bu oila emas, tayyor futbol jamoasi!" : "Yaxshi son, tortishadigan ham, yarashadigan ham odam bor."; return [m ? `${s} ${m === n ? "Bizda ham xuddi shuncha!" : `Biz esa ${m} farzandmiz.`}` : s, n >= 5 ? "wow" : "laugh"]; } },
  { k: "order", p: 1, type: "one", when: a => num(a.kids) > 1, q: "Siz nechanchi farzandsiz?", opts: a => Array.from({ length: num(a.kids) }, (_, i) => o(`${i + 1}-farzand`)),
    r: (a, me) => { const n = num(a.order), k = num(a.kids), m = num(me.nechanchi); const s = n === 1 ? "To‘ng‘ich! Hamma narsaga siz aybdorsiz, a?" : n === k ? "Kenja! Demak, non olib kelish ham sizda, eng ko‘p erkalik ham." : "O‘rtancha! Kattasi buyuradi, kichigi yig‘laydi, siz esa hammasini ko‘rasiz."; return [m ? `${s} ${m === n ? `Men ham ${m}-farzandman, dardingizni tushunaman.` : `Men ${m}-farzandman.`}` : s, "laugh"]; } },
  { k: "status", p: 1, type: "one", q: "Hozir nima bilan bandsiz?", opts: [o("Maktabda o‘qiyman", "books"), o("Talabaman", "graduation-cap"), o("Ishlayman", "briefcase"), o("Ham o‘qiyman, ham ishlayman", "alarm-clock"), o("Hozircha dam olyapman", "couch-and-lamp")],
    r: a => ({ "Maktabda o‘qiyman": ["Uy vazifasi qilindimi? Javob bermang, yuzingizdan ko‘rinib turibdi.", "laugh"], "Talabaman": ["Talaba! Hamyonda shamol, yurakda bahor. Sovg‘angizni shunga qarab tanlayman.", "love"], "Ishlayman": ["Hurmat! Dushanba kuni ham jilmaya oladigan qahramon.", "cool"], "Ham o‘qiyman, ham ishlayman": ["Qachon uxlaysiz o‘zi? Hozir ko‘zingizni bir yumib oling, kutib turaman.", "wow"], "Hozircha dam olyapman": ["Dam olish ham ish, faqat oyligi kam.", "sleep"] })[a.status] },
  { k: "klub", p: 2, type: "one", x: 1, q: "Barsami, Realmi?", opts: [o("Barsa", "soccer-ball"), o("Real", "crown")], r: (a, me) => taste("klub", a, me) },
  { k: "mashina", p: 2, type: "one", x: 1, q: "BMWmi, Mersedesmi?", opts: [o("BMW", "racing-car"), o("Mersedes", "star")], r: (a, me) => taste("mashina", a, me) },
  { k: "telefon", p: 2, type: "one", x: 1, q: "iPhonemi, Samsungmi yoki Redmi?", opts: [o("iPhone", "mobile-phone"), o("Samsung", "glowing-star"), o("Redmi", "rocket")], r: (a, me) => taste("telefon", a, me) },
  { k: "ichimlik", p: 2, type: "one", x: 1, q: "Choymi, kofemi?", opts: [o("Choy", "teacup-without-handle"), o("Kofe", "hot-beverage")], r: (a, me) => taste("ichimlik", a, me) },
  { k: "dam", p: 2, type: "one", x: 1, q: "Tog‘mi, dengizmi?", opts: [o("Tog‘", "snow-capped-mountain"), o("Dengiz", "beach-with-umbrella")], r: (a, me) => taste("dam", a, me) },
  { k: "hobbies", p: 2, type: "many", q: "Nimalarga qiziqasiz? Bir nechtasini tanlasangiz ham bo‘ladi.", opts: [o("Shaxmat", "chess-pawn"), o("Futbol", "soccer-ball"), o("Kitob", "books"), o("Kino va serial", "clapper-board"), o("Musiqa", "headphone"), o("O‘yinlar", "video-game"), o("Sayohat", "airplane"), o("Pazandalik", "cooking"), o("Dasturlash", "laptop"), o("Rasm va dizayn", "artist-palette"), o("Suratga olish", "camera-with-flash"), o("Mashinalar", "racing-car"), o("Uxlash", "bed")],
    r: (a, me) => { const h = a.hobbies.split(", "), mine = (me.qiziqish || "").split(",").map(x => x.trim()).filter(Boolean), c = mine.filter(x => h.some(y => same(x, y))); const s = h.includes("Kino va serial") && me.kino ? `Kino degani men uchun bitta: ${me.kino}! Ko‘rmagan bo‘lsangiz, yanvarda birga ko‘ramiz.` : h.includes("Uxlash") ? "Uxlash ham qiziqish! Bu sportda men jahon chempioniman." : h.length > 4 ? "Shuncha qiziqishga bir kunda necha soat bor sizda?" : `${h[0]}! Didingiz joyida.`; return [c.includes("Shaxmat") ? "Shaxmat! Ehtiyot bo‘ling, men unga shunaqa o‘rganib qolganmanki, davosi yo‘q. Bitta partiya o‘ynaymizmi?" : mine[0] === "Shaxmat" ? `${s} Men esa shaxmatga o‘rganib qolganman, davosini hali topishmagan.` : c.length ? `${s} ${c[0]} bo‘yicha biz bir jamoa ekanmiz!` : mine.length ? `${s} Men esa ko‘proq ${mine.slice(0, 2).join(" va ").toLowerCase()}ni yaxshi ko‘raman.` : s, h.includes("Uxlash") ? "sleep" : "happy"]; } },
  { k: "mood", p: 3, type: "one", q: "Shu yilni bitta holat bilan aytsangiz-chi?", opts: [o("Kulib o‘tdi", "face-with-tears-of-joy"), o("Yig‘lab o‘tdi", "loudly-crying-face"), o("Uxlab o‘tdi", "sleeping-face"), o("Uchib o‘tdi", "rocket"), o("Zo‘r o‘tdi", "smiling-face-with-sunglasses")],
    r: a => ({ "Kulib o‘tdi": ["Kulgingiz yuqumli, 2027ga ham olib o‘ting.", "laugh"], "Yig‘lab o‘tdi": ["Keling, bir quchoqlab qo‘yay. Issiq choyim ham bor.", "sad"], "Uxlab o‘tdi": ["Demak, 2027ga to‘liq quvvat bilan kiryapsiz.", "sleep"], "Uchib o‘tdi": ["Yanvar kecha emasmidi o‘zi?", "wow"], "Zo‘r o‘tdi": ["Shunday odamlar bilan do‘st bo‘lish kerak!", "cool"] })[a.mood] },
  { k: "moment", p: 3, type: "one", x: 1, q: "2026-yilning eng esda qolgan voqeasi qaysi bo‘ldi?", opts: [o("Yangi odam bilan tanishganim", "handshake"), o("Sayohatga borganim", "airplane"), o("O‘qish yoki ishdagi g‘alabam", "trophy"), o("Oilamizdagi quvonch", "house"), o("Kulgili sharmandaligim", "face-with-tears-of-joy"), o("O‘zim yozaman")], other: "O‘zim yozaman",
    r: a => ({ "Yangi odam bilan tanishganim": ["Kim ekan u? Mayli, ismini so‘ramayman. Hozircha.", "wow"], "Sayohatga borganim": ["Magnit ham olib kelmagansiz-a? Bilib qo‘ydim.", "laugh"], "O‘qish yoki ishdagi g‘alabam": ["Qarsaklar! Shu g‘alabaning oshi qachon?", "wow"], "Oilamizdagi quvonch": ["Bundan chiroyli javob bo‘lmaydi.", "love"], "Kulgili sharmandaligim": ["Hammasini aytib bering! Mayli, aytmang, o‘zim tasavvur qildim.", "laugh"] })[a.moment] || ["Buni videongizga ham qo‘shib qo‘ydim!", "cool"] },
  { k: "gave", p: 3, type: "one", q: "2026-yil sizga eng ko‘p nima berdi?", opts: [o("Yangi do‘stlar", "handshake"), o("Tajriba", "hundred-points"), o("Yutuq", "trophy"), o("Sabr", "hourglass-done"), o("Muhabbat", "red-heart"), o("Asab", "bomb")],
    r: a => ({ "Yangi do‘stlar": ["Umid qilamanki, ro‘yxatda men ham borman.", "love"], "Tajriba": ["Tajriba degani: xato qildim, lekin chiroyli aytdim.", "laugh"], "Yutuq": ["Qarsaklar! Yutuq bor joyda osh ham bo‘lishi kerak.", "wow"], "Sabr": ["Sabr qilgan odamga 2027 qarzdor.", "happy"], "Muhabbat": ["Voy-voy-voy, qizarib ketdingizmi?", "love"], "Asab": ["Bering, uni 2026-yilda qoldirib ketamiz.", "sad"] })[a.gave] },
  { k: "goal", p: 4, type: "one", q: "Hayotdagi eng katta maqsadingiz qaysi?", opts: [o("Zo‘r mutaxassis bo‘lish", "trophy"), o("O‘z biznesimni ochish", "money-bag"), o("Dunyoni kezish", "world-map"), o("Baxtli oila", "red-heart"), o("Ota-onamni rozi qilish", "house"), o("Hali qidiryapman", "thinking-face"), o("O‘zim yozaman")], other: "O‘zim yozaman",
    r: (a, me) => { const s = ({ "Zo‘r mutaxassis bo‘lish": ["Bir kun kelib “men uni taniyman” deb maqtanaman. Hozirdan mashq qilyapman.", "cool"], "O‘z biznesimni ochish": ["Birinchi mijoz men! Chegirma do‘stlarga necha foiz?", "laugh"], "Dunyoni kezish": ["Chamadoningizga men ham sig‘aman, ozgina joy bersangiz bas.", "happy"], "Baxtli oila": ["Eng chiroyli maqsad shu. Uyingizdan kulgi arimasin!", "love"], "Ota-onamni rozi qilish": ["Shu gapingiz uchun butun archani yoqib yuborgim keldi. Yaxshi odamsiz.", "love"], "Hali qidiryapman": ["Qidirayotgan odam topadi. Topsangiz, menga ham ayting.", "think"] })[a.goal] || ["Zo‘r maqsad! Yozib qo‘ydim, bir yildan keyin so‘rayman.", "cool"]; return me.maqsad ? [`${s[0]} Mening 2027-yilgi maqsadim esa bitta: ${me.maqsad}. Duo qilib turing!`, s[1]] : s; } },
  { k: "quit", p: 4, type: "one", q: "2027-yilda nimani tashlaysiz?", opts: a => a.gender === "Qiz bola"
      ? [o("“Hech narsa bo‘lmadi” deb xafa bo‘lishni", "thinking-face"), o("“Besh daqiqada tayyorman” deyishni", "alarm-clock"), o("Kiyim ko‘p, lekin kiyishga yo‘q deyishni", "gem-stone"), o("Kechasi serial ko‘rishni", "clapper-board"), ...(adult(a) ? [o("Bo‘sh yurishni: to‘y qilamiz", "ring")] : []), o("Dietani", "shortcake")]
      : [...(adult(a) ? [o("Bo‘ydoqlikni", "ring")] : []), o("“Yo‘ldaman” deb uyda o‘tirishni", "bed"), o("Dangasalikni", "couch-and-lamp"), o("Kechasi o‘yin o‘ynashni", "video-game"), o("“Ertadan sport” deyishni", "trophy"), o("Qarz berishni", "money-bag")],
    r: (a, me) => { const s = /ydoqlikni|to‘y/.test(a.quit) ? ["To‘xtang, to‘xtang! Mana bu katta yangilik-ku!", "wow"] : /Dietani/.test(a.quit) ? ["Donolik! Tort ham yolg‘iz qolmasligi kerak.", "love"] : /Qarz/.test(a.quit) ? ["Voy, men endi so‘ramoqchi edim...", "sad"] : ["Guvoh bo‘ldim. Birinchi yanvarda tekshiraman, ikkinchisida kechiraman.", "laugh"]; return me.tashlayman ? [`${s[0]} ${/ydoq/.test(a.quit) && /ydoq/.test(me.tashlayman) ? "Men ham aynan shuni tashlayman, poyga qilamizmi?" : `Men esa ${me.tashlayman} tashlayman.`}`, s[1]] : s; } },
  { k: "promise", p: 4, type: "one", q: "2027-yil uchun bitta va’da tanlang, shartnoma tuzamiz.", opts: [o("Har oy bitta kitob o‘qiyman", "books"), o("Sport bilan do‘stlashaman", "soccer-ball"), o("Telefonni kamroq ushlayman", "mobile-phone"), o("Yangi til o‘rganaman", "speech-balloon"), o("Yaqinlarimga ko‘proq vaqt ajrataman", "red-heart"), o("Orzuimga birinchi qadamni qo‘yaman", "rocket")],
    r: () => ["Bo‘ldi, orqaga yo‘l yo‘q. Hujjatni tayyorlayapman!", "cool"] },
  { k: "bestfriend", p: 4, type: "runaway", q: "Oxirgi savol: 2027-yilda ham do‘st bo‘lib qolamizmi?", yes: "Ha, albatta!", no: "Yo‘q",
    r: () => ["Bilardim! Bu do‘stlik endi rasman uzaytirildi.", "love"] },
];

// Sovg‘alar hech kimga xarajat qilmaydi: guvohnoma, suhbat va ekrandagi tabriknoma.
function gifts(a) {
  const s = a.status || "", n = first(a);
  const main = /Talaba/.test(s) ? { img: "pot-of-food", t: "Xayoliy issiq tushlik", d: "Kaloriyasi nol, narxi nol, mehri cheksiz. Ko‘zingizni yuming, hidini sezyapsizmi? Mana, talabaning eng tejamkor tushligi.", tag: "Qiymati: bir haftalik doshirakdan qimmat", bonus: "Sessiyadan omon chiqish tumori" }
    : /Maktab/.test(s) ? { img: "scroll", t: `“Uy vazifamni ${CHAR} yeb qo‘ydi” ma’lumotnomasi`, d: `Yiliga bir marta ko‘rsatiladi. Ustozlar ishonmasa, ${CHAR} javob bermaydi.`, tag: "Qiymati: beshta “besh” baho", bonus: "Qo‘ng‘iroqni tezlashtiruvchi nigoh" }
    : /shlay/.test(s) ? { img: "alarm-clock", t: "Bitta dushanbani bekor qilish guvohnomasi", d: "Istagan dushanba kuni budilnikka ko‘rsatasiz, u uyalib o‘chadi. Boshliqqa ko‘rsatish tavsiya etilmaydi.", tag: "Qiymati: bitta og‘ir dushanba", bonus: /Ham/.test(s) ? "Ikki soatlik xayoliy uyqu" : "Majlisda uxlamaslik tumori" }
    : { img: "couch-and-lamp", t: "Aybsiz dam olish litsenziyasi", d: "Egasi divanda yotganda hech kim “nima qilyapsan?” deb so‘ramaydi. Oyidan tashqari.", tag: "Qiymati: bitta shirin kun", bonus: "Pult doim yoningizda bo‘lish kafolati" };
  return [main,
    { img: "teacup-without-handle", t: "Dildan suhbat", d: `Telefonlar chetda, vaqt cheklanmagan. ${n}, gaplashadigan gaplar yig‘ilib qolgan. Vaqtini o‘zingiz tanlaysiz.`, tag: "Qiymati: pulga sotilmaydi", bonus: "Bitta sirni saqlash kafolati" },
    { img: "love-letter", t: "Noodatiy tabriknoma", d: `Hurmatli ${n}! Sizga sog‘lik tilamaymiz, uni o‘zingiz asraysiz. Pul ham tilamaymiz, u baribir ketadi. Sizga yarim tunda qo‘ng‘iroq qilsa ham koyimaydigan do‘stlar tilaymiz. Bittasi tayyor turibdi.`, tag: "Qiymati: ochmaguncha noma’lum", bonus: "Tabriknomani maqtanib ko‘rsatish huquqi" },
  ];
}
// Sirli xat: ism va javoblardan yig‘iladi, shuning uchun har kimda boshqacha chiqadi.
function wish(a) {
  const n = first(a), h = [...(a.name || "") + (a.birth || "")].reduce((x, c) => (x * 31 + c.charCodeAt(0)) >>> 0, 7), pick = (L, k) => L[Math.floor(h / (k * 7 + 1)) % L.length], hb = (a.hobbies || "").split(", ").filter(Boolean);
  const open = pick([`${n}, buni faqat siz o‘qiyapsiz, shuning uchun rostini yozaman.`, `${n}, hazil hazil bilan, endi jiddiy gap.`, `${n}, bu gapni yuzingizga aytsam uyalaman, shuning uchun xatga yozdim.`, `${n}, xatni ochdingizmi? Demak, sizga ishonsa bo‘ladi.`], 0);
  const seen = { "Yangi do‘stlar": "Atrofingizga yaxshi odamlar yig‘ilishi bejiz emas: o‘xshagan o‘xshaganini topadi.", "Tajriba": "Bu yil o‘rganganlaringiz hech qaysi kitobda yo‘q. Ular endi umrbod sizniki.", "Yutuq": "Yutug‘ingizni hamma ko‘rdi. Unga qancha mehnat ketganini esa siz bilasiz, men ham sezaman.", "Sabr": "Indamay ko‘targan kunlaringizni hech kim sanamagan bo‘lishi mumkin. Lekin ular sizni kuchli qildi.", "Muhabbat": "Yuragingizda joy ko‘p ekan. Uni asrang, shunday odam kam.", "Asab": "Og‘ir kunlar ko‘p bo‘libdi. Shunga qaramay hazilimga kuldingiz, demak sizni hech narsa yengolmaydi." }[a.gave] || "Shu yil ham o‘zingiz bo‘lib qoldingiz, bu oson ish emas.";
  const work = { "Maktabda o‘qiyman": "Baholar o‘tib ketadi, qiziquvchanligingiz qolsin.", "Talabaman": "Talabalik tez o‘tadi: ham o‘qing, ham kulib oling.", "Ishlayman": "Ish hech qachon tugamaydi, shuning uchun o‘zingizga ham vaqt qoldiring.", "Ham o‘qiyman, ham ishlayman": "Ikki yukni birga ko‘taryapsiz. Ba’zan to‘xtab nafas olish ham g‘alaba.", "Hozircha dam olyapman": "Shoshilmang, har kimning o‘z soati bor. Sizniki ham chalinadi." }[a.status] || "";
  const goal = { "Zo‘r mutaxassis bo‘lish": "2027-yilda ishingizni ko‘rgan odam “buni kim qildi?” deb so‘rasin.", "O‘z biznesimni ochish": "2027-yilda birinchi mijozingiz ham, minginchisi ham rozi bo‘lsin.", "Dunyoni kezish": "2027-yilda pasportingizda bo‘sh sahifa qolmasin.", "Baxtli oila": "Uyingizdan kulgi, dasturxoningizdan baraka arimasin.", "Ota-onamni rozi qilish": "Ota-onangiz siz haqingizda gapirganda ko‘zlari porlasin.", "Hali qidiryapman": "Qidirayotgan yo‘lingiz 2027-yilda o‘zi oldingizdan chiqsin." }[a.goal] || "Menga aytgan maqsadingiz 2027-yilda ro‘yobga chiqsin.";
  const joke = hb.includes("Shaxmat") ? "Aytgancha, shaxmatda sizga atay yutqazmayman." : hb.length ? pick([`${hb[0]} haqida gaplashadigan odam kerak bo‘lsa, men shu yerdaman.`, `Keyingi safar ko‘rishganda ${hb[0].toLowerCase()} haqida bir soat gapirib berasiz, kelishdikmi?`], 2) : "";
  const end = pick(["Do‘st bo‘lganingiz uchun rahmat.", "Yo‘lingiz qayerga olib bormasin, bitta qo‘ng‘iroq uzoqlikdaman.", "Borligingiz yaxshi. Shuni bilib qo‘ying."], 3);
  return [open, `${seen} ${work}`.trim(), `${goal} ${joke}`.trim(), end].join("\n\n");
}

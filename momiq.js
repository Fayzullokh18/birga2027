// O‘z qahramonlarimiz (rasm: img/ayiqpolvon.webp va img/oppogoy2.webp, nisbati 13:14). momiq("laugh") HTML matnini qaytaradi, kayfiyat belgisi va harakat bilan.
const MOODS = ["happy", "laugh", "wow", "think", "sleep", "love", "sad", "cool", "salom"];
const CHAR_IMG = QIZ ? "img/oppogoy2.webp" : "img/ayiqpolvon.webp";
const MOOD_ICON = { laugh: "face-with-tears-of-joy", wow: "star-struck", think: "thinking-face", sleep: "sleeping-face", love: "red-heart", sad: "loudly-crying-face", cool: "smiling-face-with-sunglasses" };
function momiq(mood = "happy") {
  const i = MOOD_ICON[mood];
  return `<img class="mq" src="${CHAR_IMG}" width="799" height="860" alt="">${i ? `<span class="mb"><img src="img/${i}.webp" alt=""></span>` : ""}`;
}
const momiqImg = {};
function loadMomiq() {
  return new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = CHAR_IMG; MOODS.forEach(m => momiqImg[m] = i); });
}

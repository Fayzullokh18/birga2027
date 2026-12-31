// Ayiqpolvon: o‘z qahramonimiz (rasm: img/ayiqpolvon.webp, nisbati 13:14). momiq("laugh") HTML matnini qaytaradi, kayfiyat belgisi va harakat bilan.
const MOODS = ["happy", "laugh", "wow", "think", "sleep", "love", "sad", "cool", "salom"];
const MOOD_ICON = { laugh: "face-with-tears-of-joy", wow: "star-struck", think: "thinking-face", sleep: "sleeping-face", love: "red-heart", sad: "loudly-crying-face", cool: "smiling-face-with-sunglasses" };
function momiq(mood = "happy") {
  const i = MOOD_ICON[mood];
  return `<img class="mq" src="img/ayiqpolvon.webp" width="799" height="860" alt="">${i ? `<span class="mb"><img src="img/${i}.webp" alt=""></span>` : ""}`;
}
const momiqImg = {};
function loadMomiq() {
  return new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = "img/ayiqpolvon.webp"; MOODS.forEach(m => momiqImg[m] = i); });
}

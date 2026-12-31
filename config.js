// Javoblar jadvaliga ulanish manzili (Google Apps Script). Qolgan sozlamalar jadvalning o‘zida.
const BACKEND = "";
const NEW_YEAR = new Date("2027-01-01T00:00:00+05:00").getTime();

// Qahramonlar ismi: BOLA asosiy sahifada va yigitlar havolasida, QIZ qizlar havolasida (qiz.html) chiqadi.
const ISM_BOLA = "Ayiqpolvon", ISM_QIZ = "Oppog‘oy";
const QIZ = /qiz(\.html)?$/.test(location.pathname), CHAR = QIZ ? ISM_QIZ : ISM_BOLA;

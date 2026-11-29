"use strict";
/* =====================================================================
   GÜNÜM — uygulamanın davranışı
   Bölümler: 1 Yardımcılar · 2 Veritabanı ve şifreleme · 3 Tema · 4 Kilit ve kurulum
   5 Süleyman notları · 6 Sayfa yönetimi · 7 Bugün · 8 Takvim · 9 Sıkıldım · 10 Mutfak
   11 Örgü · 12 Kitap · 13 Şükür, birlikte, notlar · 14 Ayarlar · 15 Gizlilik perdesi · 16 Başlatma
   Veriler hiçbir zaman internete gönderilmez.
   ===================================================================== */

/* ---------- 1. YARDIMCILAR ---------- */
const $ = (id) => document.getElementById(id);
const enc = new TextEncoder(), dec = new TextDecoder();
const pad = (n) => String(n).padStart(2, "0");
const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseIso = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseIso(s); d.setDate(d.getDate() + n); return iso(d); };
const today = () => iso(new Date());
const daysBetween = (a, b) => Math.round((parseIso(b) - parseIso(a)) / 86400000);
const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const GUNLER = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const GUN_KISA = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
const trLong = (s) => { const d = parseIso(s); return `${d.getDate()} ${AYLAR[d.getMonth()]} ${GUNLER[d.getDay()]}`; };
const trShort = (s) => { const d = parseIso(s); return `${d.getDate()} ${AYLAR[d.getMonth()]}`; };
const b64 = (buf) => { const u = new Uint8Array(buf); let s = ""; for(let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const validPin = (p) => /^\d{4,8}$/.test(p);
const clone = (o) => JSON.parse(JSON.stringify(o));
const shuffle = (a) => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const hashStr = (s) => { let h = 0; for(const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return "g" + (h >>> 0).toString(36); };
function lsGet(k, d){ try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } }
function lsSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function lsDel(k){ try { localStorage.removeItem(k); } catch(e){} }
function toast(t){ document.querySelectorAll(".toast").forEach((x) => x.remove()); const n = document.createElement("div"); n.className = "toast"; n.textContent = t; document.body.appendChild(n); setTimeout(() => n.remove(), 2400); }
function say(id, cls, t){ const m = $(id); if(m){ m.className = "msg " + (cls || ""); m.textContent = t || ""; } }
const val = (id) => ($(id) ? $(id).value.trim() : "");

const IC = {
  check: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3.2 4.5 6.8 4.5c2 0 3.4 1.1 4.2 2.4.8-1.3 2.2-2.4 4.2-2.4 3.6 0 5.6 3.7 4 6.9C19 15.6 12 20 12 20z"/></svg>',
  yarn: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M6 8c4 0 8 3 10 9M5 13c4-1 8 1 10 6M9 4.6c2 2 6 3.5 10 3"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
  pot: '<svg viewBox="0 0 24 24"><path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M2 11h20M9 7c0-1 1-1.5 1-2.5M14 7c0-1 1-1.5 1-2.5"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  people: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M15 20a5 5 0 0 1 7-4.6"/></svg>',
  letter: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
  run: '<svg viewBox="0 0 24 24"><circle cx="14" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v5M6 12l3-3 4 1 3 4 3 1M11 15l-1-5"/></svg>',
  calc: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.4 5.6L20 9.3l-4.3 3.9L17 19l-5-3-5 3 1.3-5.8L4 9.3l5.6-.7z"/></svg>',
  snow: '<svg viewBox="0 0 24 24"><path d="M12 2v20M4 7l16 10M20 7L4 17M9 3l3 3 3-3M9 21l3-3 3 3"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>',
  scale: '<svg viewBox="0 0 24 24"><path d="M5 20h14l-2-12H7z"/><circle cx="12" cy="5" r="2"/></svg>',
  leaf: '<svg viewBox="0 0 24 24"><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  film: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7.5 4v16M16.5 4v16M3 9h4.5M3 15h4.5M16.5 9H21M16.5 15H21"/></svg>',
  dice: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.2"/><circle cx="15.5" cy="15.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
  palette: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.7 0 2-1.3 1.3-2.3-.8-1.1-.2-2.7 1.4-2.7H17a4 4 0 0 0 4-4c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></svg>',
  bag2: '<svg viewBox="0 0 24 24"><path d="M6 7h12l1 13H5z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  image: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>'
};

/* ---------- 2. VERİTABANI VE ŞİFRELEME ---------- */
const ITER = 600000, LS_TEMA = "gunum-tema", LS_FAIL = "gunum-fail", LS_WIPE = "gunum-wipe";
let DBH = null, key = null, salt = null, data = null;
function openDB(){
  if(DBH) return Promise.resolve(DBH);
  return new Promise((res, rej) => { const r = indexedDB.open("gunum", 1);
    r.onupgradeneeded = () => { r.result.createObjectStore("kv"); r.result.createObjectStore("foto"); };
    r.onsuccess = () => { DBH = r.result; res(DBH); }; r.onerror = () => rej(r.error); });
}
const rq = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const os = async (n, m) => (await openDB()).transaction(n, m).objectStore(n);
const kvGet = async (k) => rq((await os("kv", "readonly")).get(k));
const kvSet = async (k, v) => rq((await os("kv", "readwrite")).put(v, k));
const fotoGet = async (k) => rq((await os("foto", "readonly")).get(k));
const fotoPut = async (k, v) => rq((await os("foto", "readwrite")).put(v, k));
const fotoDel = async (k) => rq((await os("foto", "readwrite")).delete(k));
const clearAll = async () => { await rq((await os("kv", "readwrite")).clear()); await rq((await os("foto", "readwrite")).clear()); };

async function deriveKey(secret, saltBytes, iter){
  const base = await crypto.subtle.importKey("raw", enc.encode(secret), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: saltBytes, iterations: iter || ITER, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function encBytes(k, bytes){ const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv, ct: await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, bytes) }; }
const decBytes = (k, iv, ct) => crypto.subtle.decrypt({ name: "AES-GCM", iv }, k, ct);
let saving = Promise.resolve();
function save(){
  if(!data || !key) return saving;
  const snap = JSON.stringify(data), k = key, sl = salt;
  saving = saving.then(async () => {
    const { iv, ct } = await encBytes(k, enc.encode(snap));
    await kvSet("kasa", { v: 1, iter: ITER, salt: b64(sl), iv: b64(iv), ct: b64(ct) });
  }).catch(() => toast("Kaydedilemedi. Telefonda yer kalmamış olabilir."));
  return saving;
}
async function openKasa(pin, kasa){
  const s = unb64(kasa.salt), k = await deriveKey(pin, s, kasa.iter);
  const plain = await decBytes(k, unb64(kasa.iv), unb64(kasa.ct));
  return { key: k, salt: s, data: JSON.parse(dec.decode(plain)) };
}

function yeniVeri(ad){
  return { v: 1, profil: { ad }, ayar: { otoKilit: 60, hava: true, sehir: "Gebze" }, kisisel: null, elimde: [], egzersiz: {},
    notDurum: { deste: {}, ptr: {}, gecmis: {}, fav: [], kendiPtr: 0 },
    takvim: {}, takvimS: {},
    rutin: { gorev: clone(VARSAYILAN_RUTIN), sporGun: [], sporTur: "Yürüyüş", kitapHedef: 20, suHedef: 8 },
    hazirlik: clone(VARSAYILAN_HAZIRLIK), gunluk: {},
    tarifler: [], tarifNot: {}, menu: {}, alisveris: [], dondurucu: [],
    orgu: { projeler: [], aktif: null },
    kitap: { suanki: null, biten: [], alintilar: [], hedef: 12, okuma: {} },
    film: { liste: {}, kendi: [] },
    sik: { son: [], yapildi: {}, fav: [], kendi: [] },
    birlikte: [], fotoId: null, lastBackup: null };
}
function gun(d){ d = d || today(); if(!data.gunluk[d]) data.gunluk[d] = { tik: {}, hz: {}, su: 0, sukur: ["", "", ""], ruh: "" }; return data.gunluk[d]; }

/* ---------- 3. TEMA ---------- */
let tema = Object.assign({ tema: "yun", mod: "auto", boyut: 16 }, lsGet(LS_TEMA, {}));
const darkMQ = window.matchMedia("(prefers-color-scheme: dark)");
function applyTheme(){
  const r = document.documentElement, h = new Date().getHours();
  const gece = h >= 22 || h < 7;
  const dark = tema.tema === "gece" || tema.mod === "dark" || (tema.mod === "auto" && gece);
  r.dataset.tema = tema.tema; r.dataset.mode = dark ? "dark" : "light";
  r.dataset.vakit = h >= 5 && h < 11 ? "sabah" : h >= 11 && h < 17 ? "ogle" : "aksam";
  r.style.fontSize = (tema.boyut || 16) + "px"; applyFonts();
  const mc = document.querySelector('meta[name="theme-color"]');
  if(mc) mc.content = getComputedStyle(r).getPropertyValue("--bg").trim() || "#f5f0ea";
}
setInterval(applyTheme, 60000);
/* Yazı tipleri: hepsi iPhone'un kendi fontları, internetten hiçbir şey indirilmez */
const YAZILAR = [
  // [ad, css font ailesi, grup, italik?]
  ["Palatino", '"Palatino","Palatino Linotype",serif', "Klasik"], ["Palatino İtalik", '"Palatino","Palatino Linotype",serif', "Klasik", 1],
  ["Georgia", "Georgia,serif", "Klasik"], ["Georgia İtalik", "Georgia,serif", "Klasik", 1],
  ["Baskerville", '"Baskerville",serif', "Klasik"], ["Baskerville İtalik", '"Baskerville",serif', "Klasik", 1],
  ["Hoefler Text", '"Hoefler Text",serif', "Klasik"], ["Hoefler İtalik", '"Hoefler Text",serif', "Klasik", 1],
  ["Iowan Old Style", '"Iowan Old Style",serif', "Klasik"], ["Iowan İtalik", '"Iowan Old Style",serif', "Klasik", 1],
  ["Charter", '"Charter",serif', "Klasik"], ["Cochin", '"Cochin",serif', "Klasik"], ["Cochin İtalik", '"Cochin",serif', "Klasik", 1],
  ["Didot", '"Didot",serif', "Klasik"], ["Didot İtalik", '"Didot",serif', "Klasik", 1],
  ["Bodoni 72", '"Bodoni 72",serif', "Klasik"], ["Bodoni Oldstyle", '"Bodoni 72 Oldstyle",serif', "Klasik"], ["Bodoni Smallcaps", '"Bodoni 72 Smallcaps",serif', "Klasik"],
  ["Times New Roman", '"Times New Roman",serif', "Klasik"], ["Rockwell", '"Rockwell",serif', "Klasik"], ["Copperplate", '"Copperplate",serif', "Klasik"],
  ["San Francisco", 'system-ui,-apple-system,sans-serif', "Modern"], ["Helvetica Neue", '"Helvetica Neue",Helvetica,sans-serif', "Modern"],
  ["Avenir", '"Avenir",sans-serif', "Modern"], ["Avenir Next", '"Avenir Next",sans-serif', "Modern"], ["Avenir Next Dar", '"Avenir Next Condensed",sans-serif', "Modern"],
  ["Futura", '"Futura",sans-serif', "Modern"], ["Gill Sans", '"Gill Sans",sans-serif', "Modern"], ["Optima", '"Optima",sans-serif', "Modern"], ["Optima İtalik", '"Optima",sans-serif', "Modern", 1],
  ["Verdana", "Verdana,sans-serif", "Modern"], ["Trebuchet", '"Trebuchet MS",sans-serif', "Modern"], ["Arial", "Arial,sans-serif", "Modern"],
  ["Yuvarlak", '"Arial Rounded MT Bold",sans-serif', "Modern"], ["DIN", '"DIN Alternate",sans-serif', "Modern"], ["DIN Dar", '"DIN Condensed",sans-serif', "Modern"], ["Galvji", '"Galvji",sans-serif', "Modern"],
  ["Bradley Hand", '"Bradley Hand",cursive', "El yazısı"], ["Snell Roundhand", '"Snell Roundhand",cursive', "El yazısı"], ["Savoye", '"Savoye LET",cursive', "El yazısı"],
  ["Zapfino", '"Zapfino",cursive', "El yazısı"], ["Noteworthy", '"Noteworthy",cursive', "El yazısı"], ["Marker Felt", '"Marker Felt",cursive', "El yazısı"],
  ["Chalkboard", '"Chalkboard SE",cursive', "Eğlenceli"], ["Tebeşir", '"Chalkduster",cursive', "Eğlenceli"], ["Party", '"Party LET",cursive', "Eğlenceli"],
  ["Papirüs", '"Papyrus",fantasy', "Eğlenceli"], ["Daktilo", '"American Typewriter",serif', "Eğlenceli"], ["Courier", '"Courier New",monospace', "Eğlenceli"], ["Menlo", '"Menlo",monospace', "Eğlenceli"]
];
const OKUNUR = ["Klasik", "Modern"];
const yaziBul = (ad) => YAZILAR.find((y) => y[0] === ad);
let fontVar = null;
function fontVarMi(aile){
  // Cihazda yüklü olmayan yazı tipini listeden gizlemek için ölçüm yapar
  if(/^system-ui/.test(aile)) return true;
  fontVar = fontVar || document.createElement("canvas").getContext("2d");
  const t = "Şükür ğİı mwWQ 0123 fiyat";
  return ["monospace", "serif", "sans-serif"].some((yedek) => { fontVar.font = `40px ${yedek}`; const a = fontVar.measureText(t).width; fontVar.font = `40px ${aile.split(",")[0]}, ${yedek}`; return fontVar.measureText(t).width !== a; });
}
function applyFonts(){
  const r = document.documentElement.style, n = yaziBul(tema.yaziNot), g = yaziBul(tema.yaziGenel);
  if(n){ r.setProperty("--serif", n[1]); r.setProperty("--nst", n[3] ? "italic" : "normal"); } else { r.removeProperty("--serif"); r.removeProperty("--nst"); }
  if(g){ r.setProperty("--sans", g[1]); r.setProperty("--display", g[1]); } else { r.removeProperty("--sans"); r.removeProperty("--display"); }
}
const TEMALAR = [["yun", "Yün ve Kitap", ["#f5f0ea", "#8e4f5a", "#b88a5a"]], ["adacayi", "Adaçayı", ["#f1f4f0", "#4f7563", "#b0955a"]], ["gece", "Gece Nöbeti", ["#11131c", "#a99cf0", "#e6b866"]]];
const themePickHtml = () => `<div class="themepick">${TEMALAR.map(([k, ad, c]) => `<button type="button" data-act="setTema" data-v="${k}" aria-pressed="${tema.tema === k}"><span class="sw">${c.map((x) => `<i style="background:${x}"></i>`).join("")}</span>${ad}</button>`).join("")}</div>`;

/* ---------- 4. KİLİT VE KURULUM ---------- */
let hiddenAt = 0, onNoteScreen = false;
function failState(){ return lsGet(LS_FAIL, { n: 0, until: 0 }); }
function girisSelam(){ const h = new Date().getHours(); return h < 5 ? ["İyi geceler", "ay"] : h < 11 ? ["Günaydın", "gunes"] : h < 17 ? ["İyi günler", "yaprak"] : h < 22 ? ["İyi akşamlar", "kitap"] : ["İyi geceler", "ay"]; }
const TUS_SIL = '<svg viewBox="0 0 24 24"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1zM12 9l6 6M18 9l-6 6"/></svg>';
const TUS_OK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
const LS_KVKK = "gunum-kvkk", KANUN_URL = "https://www.mevzuat.gov.tr/Metin1.Aspx?MevzuatKod=1.5.6698&MevzuatIliski=0&sourceXmlSearch=6698&Tur=1&Tertip=5&No=6698";
function kvkkEkrani(){
  const [, cizim] = girisSelam();
  $("lock").className = "lock gutter kurulum";
  $("lock").innerHTML = `<div class="lockbox kvkkbox">
    <div class="girisust"><div class="hale">${illusSvg(cizim, true)}</div><p class="selam">Başlamadan önce</p><h1>Verilerin sende</h1><p class="alt">Uygulamayı kullanmadan önce kişisel verilerinin nasıl korunduğunu oku ve onayla.</p></div>
    <div class="card kurkart kvkkmetin">
      <h3>Aydınlatma metni</h3>
      <p class="small"><b>Ne tutulur?</b> Adın, mesai ve izin takvimin, günlük görevlerin, su ve ruh hali kayıtların, şükür notların, tarif, alışveriş, örgü, kitap ve film kayıtların, eklediğin fotoğraflar ve takvime yüklediğin çalışma listeleri. Su, ruh hali ve spor gibi bilgiler KVKK md. 6 kapsamında sağlık verisi sayılabilir.</p>
      <p class="small"><b>Nerede tutulur?</b> Yalnızca bu telefonda, PIN'inden türetilen anahtarla AES-256 ile şifreli olarak. Hiçbir sunucuya gönderilmez. Uygulamayı hazırlayan kişi de dahil kimse göremez.</p>
      <p class="small"><b>İnternet bağlantısı:</b> Sadece hava durumu (Open-Meteo, şehir koordinatı) ve kitap bilgisi (Open Library, aradığın kitap adı) için bilgi alınır. İkisi de ayarlardan kapatılabilir.</p>
      <p class="small"><b>Hukuki dayanak:</b> Uygulama, 6698 sayılı Kanun md. 28/1-a kapsamında yalnızca kişisel ve aile içi kullanım için tasarlanmıştır. Veri güvenliği için md. 12'deki tedbirler (şifreleme, PIN, otomatik kilit) uygulanır.</p>
      <p class="small"><b>Hakların (md. 11):</b> Verilerinin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltilmesini ve silinmesini isteme haklarına sahipsin. Bu uygulamada tüm veriler senin elinde: Daha › Gizlilik ve güvenlik bölümünden tamamını tek dokunuşla silebilirsin.</p>
      <a class="btn soft block" href="${KANUN_URL}" target="_blank" rel="noopener noreferrer">${IC.book}6698 sayılı Kanunun tam metnini oku (mevzuat.gov.tr)</a>
      <p class="tiny muted">Kanunun güncel ve resmî metni Adalet Bakanlığı'nın mevzuat sitesinde açılır.</p>
      <label class="onaykutu"><input type="checkbox" id="kvkkCb" data-chg="kvkkCb"><span>Aydınlatma metnini okudum, anladım. Verilerimin bu şekilde işlenmesini onaylıyorum.</span></label>
      <button class="btn block" id="kvkkBtn" type="button" data-act="kvkkOnay" disabled>Onayla ve devam et</button>
    </div></div>`;
}
function pinCiz(){ const v = ($("u-pin") || {}).value || "", n = Math.max(4, v.length), el = $("pindots"); if(el) el.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i < v.length ? "on" : ""}"></i>`).join(""); }
async function showLock(){
  $("app").hidden = true; $("lock").hidden = false; $("curtain").hidden = true; $("overlay").innerHTML = "";
  applyTheme();
  const has = !!(await kvGet("kasa").catch(() => null)), [selam, cizim] = girisSelam();
  if(!lsGet(LS_KVKK, null)) return kvkkEkrani();
  $("lock").className = "lock gutter " + (has ? "giris" : "kurulum");
  $("lock").innerHTML = has ? `
    <div class="lockbox">
      <div class="girisust">
        <div class="hale">${illusSvg(cizim, true)}</div>
        <p class="selam">${selam}</p>
        <h1>Günlüğüm</h1>
        <p class="alt">PIN'ini gir</p>
      </div>
      <input id="u-pin" type="password" inputmode="none" readonly tabindex="-1" maxlength="8" aria-label="PIN" class="gizli">
      <div class="pindots" id="pindots" aria-hidden="true"></div>
      <p class="msg" id="u-msg" role="status"></p>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" data-act="tus" data-v="${n}">${n}</button>`).join("")}
        <button type="button" class="sil" data-act="tusSil" aria-label="Sil">${TUS_SIL}</button><button type="button" data-act="tus" data-v="0">0</button><button type="button" class="ok" data-act="unlock" aria-label="Aç">${TUS_OK}</button></div>
      <button class="unuttum" type="button" data-act="forgot">PIN'imi unuttum</button>
      <div class="card" id="forgotBox" hidden><p class="small muted">Veriler PIN'inle şifrelendiği için PIN olmadan açılamaz. Yedeğin varsa yeni kurulum yapıp Daha › Yedek bölümünden geri yükleyebilirsin.</p><button class="btn danger" type="button" data-act="resetAll">Tüm verileri silip yeniden başla</button></div>
    </div>` : `
    <div class="lockbox">
      <div class="girisust">
        <div class="hale">${illusSvg(cizim, true)}</div>
        <p class="selam">${selam}</p>
        <h1>Günlüğüm'e hoş geldin</h1>
        <p class="alt">Nöbetine, mutfağına ve hobilerine göre şekillenen kişisel günün. Her şey sadece bu telefonda ve şifreli durur.</p>
      </div>
      <div class="card kurkart">
        <div class="field"><label class="lb" for="s-ad">Adın</label><input id="s-ad" autocomplete="given-name" placeholder="Sana böyle hitap edeceğiz"></div>
        <div class="field"><span class="lb">Tema</span>${themePickHtml()}</div>
        <div class="grid2"><div class="field"><label class="lb" for="s-pin">PIN <span class="muted small">(4–8 rakam)</span></label><input class="pin" id="s-pin" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8"></div>
        <div class="field"><label class="lb" for="s-pin2">PIN tekrar</label><input class="pin" id="s-pin2" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8"></div></div>
        <div class="field"><label class="lb" for="s-key">Anahtar kelime</label><input id="s-key" type="password" autocomplete="off" placeholder="Süleyman'ın söylediği kelime"><span class="hint">Süleyman'ın sana yazdığı notları açar. Bilmiyorsan boş bırak, sonra girersin.</span></div>
        <button class="btn block" type="button" data-act="setup">Başla</button>
        <p class="msg" id="s-msg" role="status"></p>
      </div>
      <p class="tiny muted" style="text-align:center">PIN'ini unutursan veriler açılamaz. Devam ederek <button class="btn ghost small" style="padding:0;border:0" type="button" data-act="kvkkPre">KVKK bilgilendirmesini</button> okuduğunu kabul edersin.</p>
    </div>`;
  if(has) pinCiz();
}
document.addEventListener("keydown", (e) => {
  if($("lock").hidden || !$("u-pin")) return;
  if(/^\d$/.test(e.key)){ const i = $("u-pin"); if(i.value.length < 8){ i.value += e.key; pinCiz(); } e.preventDefault(); }
  else if(e.key === "Backspace"){ ACT.tusSil(); e.preventDefault(); }
  else if(e.key === "Enter"){ doUnlock(); e.preventDefault(); }
});
function lock(){
  if(data && key) save();
  key = null; salt = null; data = null; onNoteScreen = false;
  photoUrl && URL.revokeObjectURL(photoUrl); photoUrl = null; albumUrl && URL.revokeObjectURL(albumUrl); albumUrl = null; stopTimersTick();
  $("main").innerHTML = ""; showLock();
}
async function doSetup(){
  const ad = val("s-ad"), p1 = $("s-pin").value, p2 = $("s-pin2").value, kw = $("s-key").value;
  if(!ad) return say("s-msg", "err", "Adını yaz.");
  if(!validPin(p1)) return say("s-msg", "err", "PIN 4 ile 8 rakam arasında olmalı.");
  if(p1 !== p2) return say("s-msg", "err", "İki PIN aynı değil.");
  if(/^(\d)\1+$/.test(p1) || "0123456789".includes(p1) || "9876543210".includes(p1)) return say("s-msg", "err", "Bu PIN çok kolay tahmin edilir. Başka bir PIN seç.");
  say("s-msg", "", "Hazırlanıyor…");
  try {
    salt = crypto.getRandomValues(new Uint8Array(16)); key = await deriveKey(p1, salt, ITER);
    data = yeniVeri(ad);
    if(kw.trim()){ const r = await loadPaket(kw); if(!r.ok) return say("s-msg", "err", r.msg); }
    await save(); enterApp();
  } catch(e){ say("s-msg", "err", "Kurulum tamamlanamadı. Tekrar dene."); }
}
async function doUnlock(){
  const fs = failState();
  if(Date.now() < fs.until) return say("u-msg", "err", `Çok fazla yanlış deneme. ${Math.ceil((fs.until - Date.now()) / 1000)} sn bekle.`);
  const pin = $("u-pin").value;
  if(!validPin(pin)) return say("u-msg", "err", "En az 4 rakam gir.");
  say("u-msg", "", "Açılıyor…");
  try {
    const r = await openKasa(pin, await kvGet("kasa"));
    key = r.key; salt = r.salt; data = Object.assign(yeniVeri(""), r.data);
    lsSet(LS_FAIL, { n: 0, until: 0 }); enterApp();
  } catch(e){
    const n = fs.n + 1;
    if(lsGet(LS_WIPE, false) && n >= 10){ await clearAll(); lsSet(LS_FAIL, { n: 0, until: 0 }); say("u-msg", "err", "10 yanlış deneme: tüm veriler silindi."); setTimeout(showLock, 1500); return; }
    const wait = n >= 5 ? Math.min(300, 30 * Math.pow(2, n - 5)) * 1000 : 0;
    lsSet(LS_FAIL, { n, until: Date.now() + wait });
    say("u-msg", "err", wait ? `PIN yanlış. ${wait / 1000} sn bekle.` : "PIN yanlış."); $("u-pin").value = ""; pinCiz();
    const pd = $("pindots"); if(pd){ pd.classList.remove("salla"); void pd.offsetWidth; pd.classList.add("salla"); }
  }
}
function enterApp(){
  $("lock").hidden = true; $("lock").innerHTML = ""; $("app").hidden = false;
  migrateTakvim(); loadPhoto(); albumKapak(); startTimersTick(); havaGetir();
  if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if(data.kisisel) showNoteScreen(); else go("bugun");
}

/* ---------- 5. SÜLEYMAN NOTLARI ---------- */
const normKw = (s) => s.toLocaleLowerCase("tr").trim().replace(/\s+/g, " ");
async function loadPaket(kw){
  let j;
  try { const r = await fetch("kisisel.json", { cache: "no-store" }); if(!r.ok) throw 0; j = await r.json(); }
  catch(e){ return { ok: false, msg: "Not paketi bulunamadı. Süleyman'dan kisisel.json dosyasını yüklemesini iste. Şimdilik anahtar kelimeyi boş bırakabilirsin." }; }
  try {
    const k = await deriveKey(normKw(kw), unb64(j.salt), j.iter);
    const p = JSON.parse(dec.decode(await decBytes(k, unb64(j.iv), unb64(j.ct))));
    data.kisisel = p; return { ok: true };
  } catch(e){ return { ok: false, msg: "Anahtar kelime doğru değil." }; }
}
function noteFor(d){
  const nd = data.notDurum, P = data.kisisel; if(!P) return null;
  if(nd.gecmis[d]) return nd.gecmis[d];
  const md = d.slice(5);
  let n;
  if(P.ozel && P.ozel[md]) n = { t: P.ozel[md], tema: "Özel gün" };
  else if(P.kendi && nd.kendiPtr < P.kendi.length){ n = P.kendi[nd.kendiPtr]; nd.kendiPtr++; }
  else {
    const havuz = turOf(d) === "nobet" && P.nobet && P.nobet.length ? "nobet" : "genel";
    const list = P[havuz];
    if(!nd.deste[havuz] || nd.ptr[havuz] >= nd.deste[havuz].length || nd.deste[havuz].length !== list.length){ nd.deste[havuz] = shuffle(list.map((_, i) => i)); nd.ptr[havuz] = 0; }
    n = list[nd.deste[havuz][nd.ptr[havuz]++]];
  }
  nd.gecmis[d] = { t: n.t, tema: n.tema };
  save(); return nd.gecmis[d];
}
function showNoteScreen(){
  const d = today(), n = noteFor(d); if(!n) return go("bugun");
  onNoteScreen = true;
  const fav = data.notDurum.fav.includes(d);
  $("overlay").innerHTML = `<div class="notscreen" data-act="closeNote">
    ${illusSvg(illusFor(d), true)}
    <div class="letter" data-act="closeNote">
      <div class="date">${esc(trLong(d))}</div>
      <div class="tema">${esc(n.tema || "")}</div>
      <div class="text">${esc(n.t)}</div>
      <div class="sign">— ${esc(data.kisisel.imza || "")}</div>
    </div>
    <div class="notactions">
      <button class="heart" type="button" data-act="favNote" data-d="${d}" aria-pressed="${fav}" aria-label="Favorilere ekle">${IC.heart}</button>
      <button class="btn" type="button" data-act="closeNote">Güne başla</button>
    </div></div>`;
}

/* ---------- 6. SAYFA YÖNETİMİ ---------- */
const P = {};
let cur = { name: "bugun", arg: null }, hist = [], sonCizilen = "";
function go(name, arg, opts){
  opts = opts || {};
  if(!opts.back && cur.name !== name && P[name].parent) hist.push(cur);
  if(!P[name].parent) hist = [];
  cur = { name, arg }; render(); window.scrollTo(0, 0);
}
function back(){ const p = hist.pop(); if(p){ cur = p; render(); } else go(P[cur.name].parent || "bugun"); }
function render(){
  if(!data) return;
  const pg = P[cur.name];
  $("title").textContent = typeof pg.t === "function" ? pg.t(cur.arg) : pg.t;
  $("backBtn").hidden = !pg.parent;
  const tab = pg.tab || cur.name;
  document.querySelectorAll("#tabbar button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === tab)));
  const renk = ["takvim", "sikildim"].includes(tab) ? tab : tab === "mutfak" ? "mutfak" : /^orgu/.test(cur.name) ? "orgu" : cur.name === "kitap" ? "kitap" : "";
  if(renk) $("app").dataset.renk = renk; else delete $("app").dataset.renk;
  const ayni = sonCizilen === cur.name + "|" + cur.arg; sonCizilen = cur.name + "|" + cur.arg;
  $("main").innerHTML = `<div class="page${ayni ? " noanim" : ""}">${pg.r(cur.arg)}</div>`;
  pg.after && pg.after(cur.arg);
}
const rerender = () => render();

/* Eylemler: her düğmenin data-act değeri buradaki bir işlevi çağırır */
const ACT = {};
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-act]"); if(!a) return;
  const f = ACT[a.dataset.act]; if(f){ if(a.dataset.act !== "closeNote") e.stopPropagation(); f(a, e); }
});
document.addEventListener("change", (e) => { const a = e.target.closest("[data-chg]"); if(a && ACT[a.dataset.chg]) ACT[a.dataset.chg](a, e); });
document.addEventListener("input", (e) => { const a = e.target.closest("[data-inp]"); if(a && ACT[a.dataset.inp]) ACT[a.dataset.inp](a, e); });
document.querySelectorAll("#tabbar button").forEach((b) => b.addEventListener("click", () => data && go(b.dataset.tab)));
$("backBtn").addEventListener("click", back);
window.addEventListener("scroll", () => document.querySelector(".top").classList.toggle("scrolled", window.scrollY > 8), { passive: true });
$("lockBtn").addEventListener("click", lock);

ACT.tus = (b) => { const i = $("u-pin"); if(i.value.length >= 8) return; i.value += b.dataset.v; say("u-msg", "", ""); pinCiz(); };
ACT.tusSil = () => { const i = $("u-pin"); i.value = i.value.slice(0, -1); pinCiz(); };
ACT.kvkkCb = (el) => { $("kvkkBtn").disabled = !el.checked; };
ACT.kvkkOnay = () => { if(!$("kvkkCb").checked) return; lsSet(LS_KVKK, { v: 1, tarih: new Date().toISOString() }); showLock(); };
ACT.unlock = doUnlock; ACT.setup = doSetup;
ACT.forgot = () => { $("forgotBox").hidden = !$("forgotBox").hidden; };
ACT.resetAll = (b) => confirmTwice(b, "Emin misin? Her şey silinecek", async () => { await clearAll(); lsDel(LS_FAIL); showLock(); });
ACT.kvkkPre = () => { $("overlay").innerHTML = `<div class="notscreen" style="justify-content:flex-start;overflow:auto"><div class="page" style="max-width:520px;width:100%">${kvkkHtml()}<button class="btn block" type="button" data-act="closeOverlay">Kapat</button></div></div>`; };
ACT.closeOverlay = () => { $("overlay").innerHTML = ""; };
ACT.setTema = (b) => { tema.tema = b.dataset.v; lsSet(LS_TEMA, tema); applyTheme(); document.querySelectorAll('[data-act="setTema"]').forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.v === tema.tema))); };
ACT.closeNote = (b, e) => { if(e.target.closest(".heart")) return; if(!onNoteScreen) return; onNoteScreen = false; $("overlay").innerHTML = ""; go("bugun"); };
ACT.favNote = (b) => { const d = b.dataset.d, f = data.notDurum.fav, i = f.indexOf(d); if(i >= 0) f.splice(i, 1); else f.push(d); b.setAttribute("aria-pressed", String(i < 0)); save(); if(!onNoteScreen) rerender(); };

function confirmTwice(btn, ask, action){
  if(btn.dataset.armed){ delete btn.dataset.armed; action(); return; }
  const orig = btn.innerHTML; btn.dataset.armed = "1"; btn.textContent = ask;
  setTimeout(() => { if(btn.isConnected && btn.dataset.armed){ delete btn.dataset.armed; btn.innerHTML = orig; } }, 4000);
}

/* ---------- Gün türü ---------- */
const turPill = (t) => t ? `<span class="pill" style="color:var(--${t});background:color-mix(in srgb,var(--${t}) 14%,var(--paper))"><i></i>${GUN_TURU[t].ad}</span>` : `<span class="pill" style="color:var(--muted);background:var(--bg2)"><i></i>Gün türü seçilmedi</span>`;

/* ---------- 7. BUGÜN ---------- */
function gorevler(d){
  const t = turOf(d), r = data.rutin, list = (r.gorev[t || "mesai"] || []).slice();
  const wd = (parseIso(d).getDay() + 6) % 7;
  if(r.sporGun.includes(wd) && t !== "nobet") list.push("Spor: " + (r.sporTur || "egzersiz"));
  if(r.kitapHedef) list.push(`Kitap: ${r.kitapHedef} sayfa`);
  return list.map((x) => ({ id: hashStr(x), t: x }));
}
/* El çizimi illüstrasyonlar (mevsime, saate ve gün türüne göre) */
const ILLUS = {
  cay: '<ellipse class="f2" cx="48" cy="84" rx="34" ry="6"/><path class="f1" d="M20 46h52v10a26 26 0 0 1-52 0z"/><path class="st" d="M20 46h52v10a26 26 0 0 1-52 0zM72 52h5a9 9 0 0 1 0 18h-7M14 84h68"/><path class="st2 steam" d="M36 36c-4-5 4-8 0-14M48 36c-4-5 4-8 0-14M60 36c-4-5 4-8 0-14"/>',
  yumak: '<circle class="f1" cx="44" cy="58" r="27"/><path class="st" d="M44 31a27 27 0 1 0 .1 0M20 50c14-2 32 6 42 24M19 63c14-4 28 2 37 17M31 34c6 10 21 17 37 17"/><path class="st2" d="M66 18l16 62M77 16l9 58"/><circle class="f2" cx="66" cy="18" r="4"/><circle class="f2" cx="77" cy="16" r="4"/>',
  kitap: '<path class="f1" d="M50 34c-10-8-24-9-34-6v46c10-3 24-2 34 6z"/><path class="f2" d="M50 34c10-8 24-9 34-6v46c-10-3-24-2-34 6z"/><path class="st" d="M50 34c-10-8-24-9-34-6v46c10-3 24-2 34 6zM50 34c10-8 24-9 34-6v46c-10-3-24-2-34 6zM50 34v46"/><path class="st2" d="M24 43c6-1 12 0 18 2M24 53c6-1 12 0 18 2M24 63c6-1 12 0 18 2M58 45c6-2 12-3 18-2M58 55c6-2 12-3 18-2"/>',
  ay: '<path class="f1" d="M60 18a32 32 0 1 0 24 48A26 26 0 0 1 60 18z"/><path class="st" d="M60 18a32 32 0 1 0 24 48A26 26 0 0 1 60 18z"/><path class="st2" d="M78 20v9M73.5 24.5h9M88 40v6M85 43h6M20 22v6M17 25h6"/>',
  gunes: '<circle class="f2" cx="50" cy="44" r="15"/><circle class="st2" cx="50" cy="44" r="15"/><path class="st2" d="M50 17v6M50 65v6M23 44h6M71 44h6M31 25l4 4M65 59l4 4M69 25l-4 4M35 59l-4 4"/><path class="f1" d="M8 86c14-13 30-13 42-5 12-8 28-8 42 5z"/><path class="st" d="M8 86c14-13 30-13 42-5 12-8 28-8 42 5"/>',
  yaprak: '<path class="f2" d="M32 62h36l-5 24H37z"/><path class="f1" d="M50 46c-9 0-17-6-17-17 9 0 17 6 17 17zM50 40c9 0 17-6 17-17-9 0-17 6-17 17z"/><path class="st" d="M32 62h36l-5 24H37zM50 62V30M50 46c-9 0-17-6-17-17 9 0 17 6 17 17zM50 40c9 0 17-6 17-17-9 0-17 6-17 17z"/>'
};
const illusSvg = (k, big) => `<svg class="illus${big ? " big" : ""}" viewBox="0 0 100 100" aria-hidden="true">${ILLUS[k]}</svg>`;
const yilGunu = (d) => daysBetween(d.slice(0, 4) + "-01-01", d);
function illusFor(d){
  const t = turOf(d), h = new Date().getHours(), n = yilGunu(d);
  if(t === "nobet") return h >= 17 || h < 7 ? "ay" : "cay";
  if(t === "ertesi") return "cay";
  if(h >= 21 || h < 6) return "ay";
  const havuz = h < 11 ? ["gunes", "cay", "yaprak"] : h < 17 ? ["yaprak", "kitap", "gunes", "yumak"] : ["kitap", "yumak", "cay"];
  return havuz[n % havuz.length];
}
const TUR_IC = {
  nobet: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  ertesi: '<svg viewBox="0 0 24 24"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/></svg>',
  mesai: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12.5h18"/></svg>',
  izin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
};
const ALT_YAZI = {
  nobet: ["Nöbetin var. Kolay gelsin, akşam eve sağ salim dön.", "Uzun bir gün seni bekliyor. Suyunu ve molanı unutma.", "Bugün başkalarına iyi geleceksin. Kendini de unutma."],
  ertesi: ["Nöbet ertesi. Önce dinlen, gerisi bekleyebilir.", "Yorgunluğun hakkın. Bugün yavaş git.", "Bugün az şey yap, ama kendine iyi gelenleri yap."],
  mesai: ["Sakin ve düzenli bir gün olsun.", "Akşam kendine ayıracağın on dakikayı şimdiden kenara koy.", "Küçük adımlarla güzel bir gün."],
  izin: ["Bugün senin günün. Acele yok.", "Örgü mü, kitap mı, mutfak mı? Keyfine göre seç.", "Dinlen, oyalan, keyfini çıkar."]
};
let planAcik = false;
P.bugun = { t: "", r: () => {
  const d = today(), g = gun(d), t = turOf(d), tomorrowNobet = turOf(addDays(d, 1)) === "nobet";
  const h = new Date().getHours(), ad = data.profil.ad || "";
  const selam = h < 5 ? "İyi geceler" : h < 11 ? "Günaydın" : h < 17 ? "İyi günler" : h < 22 ? "İyi akşamlar" : "İyi geceler";
  const tasks = gorevler(d), doneN = tasks.filter((x) => g.tik[x.id]).length;
  const sirali = tasks.filter((x) => !g.tik[x.id]).concat(tasks.filter((x) => g.tik[x.id]));
  const gorunen = planAcik ? sirali : sirali.slice(0, 3);
  const note = data.kisisel ? data.notDurum.gecmis[d] || noteFor(d) : null;
  const sukurN = g.sukur.filter(Boolean).length, n = yilGunu(d);
  const taskLi = (x) => `<div class="li ${g.tik[x.id] ? "done" : ""}"><button class="check" type="button" role="checkbox" aria-checked="${!!g.tik[x.id]}" data-act="tik" data-id="${x.id}">${IC.check}</button><span class="grow t">${esc(x.t)}</span></div>`;
  return `
  <div class="hello${albumUrl || (data.album || []).length === 0 ? " kose" : ""}">
    ${albumUrl ? `<button class="polaroid" type="button" data-act="albumAc" aria-label="Albümü aç"><img src="${albumUrl}" alt=""></button>` : (data.album || []).length ? "" : `<button class="polaroid bos" type="button" data-act="go" data-p="album" aria-label="Albüme fotoğraf ekle"><span>${IC.plus}</span><small>Albüm</small></button>`}
    <span class="date">${esc(trLong(d))}</span>
    <h1>${selam}${ad ? `,<br><em>${esc(ad)}</em>` : ""}</h1>
    ${t ? `<p class="sub">${esc(ALT_YAZI[t][n % ALT_YAZI[t].length])}</p>
    <button class="daytype" type="button" data-act="go" data-p="takvim" style="--c:var(--${t})">${TUR_IC[t]}${esc(KOD_AD(data.takvim[d]) || GUN_TURU[t].ad)}</button>` : ""}
  </div>
  ${havaHtml()}
  ${d.slice(5) === "05-10" ? `<button class="card tint" type="button" data-act="go" data-p="yil" style="text-align:left"><b>Bugün 10 Mayıs</b><br><span class="small muted">Bir yılınızın özeti seni bekliyor</span></button>` : ""}
  ${!t ? `<div class="askday"><h2>Bugün çalışıyor musun?</h2><div class="daybtns"><button type="button" data-act="setTodayTur" data-v="g" style="--c:var(--mesai)">${TUR_IC.mesai}Gündüz</button><button type="button" data-act="setTodayTur" data-v="n" style="--c:var(--nobet)">${TUR_IC.nobet}Gece</button><button type="button" data-act="setTodayTur" data-v="bos" style="--c:var(--izin)">${TUR_IC.izin}Boşum</button></div></div>` : ""}
  ${note ? `<button class="notecard" type="button" data-act="openNote"><span class="body"><span class="k">Süleyman'dan</span><span class="q">${esc(note.t)}</span></span>${illusSvg(illusFor(d))}</button>` : ""}
  ${photoUrl ? fotoHtml("bugun") : ""}
  ${tomorrowNobet ? `<div class="card prep"><div class="row between"><h2>Yarın nöbetin var</h2><span class="pill">${data.hazirlik.filter((_, i) => g.hz[i]).length}/${data.hazirlik.length}</span></div>
    <p class="muted small">Bu akşam hazırlarsan sabah daha rahat çıkarsın.</p>
    <div class="list">${data.hazirlik.map((x, i) => `<div class="li ${g.hz[i] ? "done" : ""}"><button class="check" type="button" role="checkbox" aria-checked="${!!g.hz[i]}" data-act="tikHz" data-i="${i}">${IC.check}</button><span class="grow t">${esc(x)}</span></div>`).join("")}</div></div>` : ""}
  <div class="card">
    <div class="row between"><h2>Bugün için</h2><span class="pill">${doneN}/${tasks.length}</span></div>
    <div class="bar"><i style="width:${tasks.length ? doneN / tasks.length * 100 : 0}%"></i></div>
    ${doneN === tasks.length && tasks.length ? `<p class="allgood">${IC.check} Hepsi tamam. Gerisi keyif.</p>` : ""}
    <div class="list">${gorunen.map(taskLi).join("")}</div>
    ${sirali.length > 3 ? `<button class="more" type="button" data-act="planAc">${planAcik ? "Daha az göster" : `${sirali.length - 3} madde daha`}</button>` : ""}
  </div>
  <div class="quick">
    <button type="button" data-act="go" data-p="orguSayac">${IC.yarn}Örgüm</button>
    <button type="button" data-act="go" data-p="kitap">${IC.book}Kitabım</button>
    <button type="button" data-act="go" data-p="sukur">${IC.pen}Şükür</button>
    <button type="button" data-act="go" data-p="birlikte">${IC.people}Birlikte</button>
  </div>
  <div class="card">
    <div class="row between"><h2>Su</h2><span class="muted small">${g.su} / ${data.rutin.suHedef} bardak</span></div>
    <div class="water">${Array.from({ length: data.rutin.suHedef }, (_, i) => `<button type="button" class="${i < g.su ? "on" : ""}" data-act="su" data-i="${i}" aria-label="${i + 1}. bardak"></button>`).join("")}</div>
  </div>
  <div class="card">
    <h2>Bugün nasılsın?</h2>
    <div class="mood">${RUH_HALLERI.map(([k, ad]) => `<button type="button" data-act="ruh" data-v="${k}" aria-pressed="${g.ruh === k}">${ad}</button>`).join("")}</div>
  </div>
  ${(g.ruh === "yorgun" || g.ruh === "zor") && eskiSukur() ? (() => { const e = eskiSukur(); return `<div class="notecard"><span class="body"><span class="k">Hatırlıyor musun? · ${esc(trShort(e.d))}</span><span class="q">${esc(e.t)}</span><span class="small muted">Zor günler de geçer. Bu da senin yazdığın bir güzellikti.</span></span>${illusSvg("yaprak")}</div>`; })() : ""}
  <button class="card" type="button" data-act="go" data-p="sukur" style="text-align:left">
    <div class="row between"><h2>Şükür defteri</h2><span class="pill">${sukurN}/3</span></div>
    <p class="muted small">${sukurN === 3 ? "Bugün için tamam. Ne güzel." : esc(SUKUR_SORULARI[n % SUKUR_SORULARI.length])}</p>
  </button>`;
} };
ACT.planAc = () => { planAcik = !planAcik; rerender(); };
ACT.go = (b) => go(b.dataset.p, b.dataset.arg);
ACT.openNote = () => showNoteScreen();
ACT.setTodayTur = (b) => { if(b.dataset.v === "bos"){ data.takvim[today()] = "bos"; save(); return rerender(); } gunSheet(today(), "ben"); };
ACT.tik = (b) => {
  const g = gun(), id = b.dataset.id; g.tik[id] = !g.tik[id]; save();
  const tasks = gorevler(today()); rerender();
  if(g.tik[id] && tasks.every((x) => g.tik[x.id])) celebrate("Bugünün planı tamam. Harikasın!");
};
ACT.tikHz = (b) => { const g = gun(), i = b.dataset.i; g.hz[i] = !g.hz[i]; save(); rerender(); if(data.hazirlik.every((_, k) => g.hz[k])) toast("Yarına hazırsın. Kolay gelsin!"); };
ACT.su = (b) => { const g = gun(), i = +b.dataset.i; g.su = g.su === i + 1 ? i : i + 1; save();
  b.parentNode.querySelectorAll("button").forEach((x, k) => x.classList.toggle("on", k < g.su));
  const lbl = b.closest(".card").querySelector(".muted.small"); if(lbl) lbl.textContent = `${g.su} / ${data.rutin.suHedef} bardak`;
  if(g.su === data.rutin.suHedef) toast("Günlük su hedefin tamam!"); };
ACT.ruh = (b) => { const g = gun(); g.ruh = g.ruh === b.dataset.v ? "" : b.dataset.v; save(); rerender(); };
function celebrate(t){
  toast(t);
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"); c.className = "confetti"; c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
  const ctx = c.getContext("2d"), cs = getComputedStyle(document.documentElement);
  const cols = ["--accent", "--accent2", "--izin", "--mesai"].map((v) => cs.getPropertyValue(v).trim());
  const ps = Array.from({ length: 70 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .4, vy: 2 + Math.random() * 3, vx: -1 + Math.random() * 2, r: 3 + Math.random() * 4, c: pick(cols), a: Math.random() * 6 }));
  let f = 0; (function step(){ ctx.clearRect(0, 0, c.width, c.height); ps.forEach((p) => { p.y += p.vy; p.x += p.vx; p.a += .1; ctx.fillStyle = p.c; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r, p.r * .6, p.a, 0, 7); ctx.fill(); }); if(++f < 110) requestAnimationFrame(step); else c.remove(); })();
}

/* Rutin ayarları */
let rutinTur = "nobet";
P.rutin = { t: "Rutinim", parent: "bugun", tab: "bugun", r: () => {
  const r = data.rutin;
  return `
  <div class="card"><h2>Gün türüne göre görevler</h2>
    <div class="seg">${Object.keys(GUN_TURU).map((k) => `<button type="button" data-act="rutinTur" data-v="${k}" aria-pressed="${rutinTur === k}">${GUN_TURU[k].kisa}</button>`).join("")}</div>
    <div class="list">${(r.gorev[rutinTur] || []).map((x, i) => `<div class="li"><span class="grow">${esc(x)}</span><button class="x" type="button" data-act="rutinDel" data-i="${i}" aria-label="Sil">✕</button></div>`).join("") || '<p class="muted small">Görev yok.</p>'}</div>
    <div class="row"><input id="rutinYeni" placeholder="Yeni görev"><button class="btn small" type="button" data-act="rutinAdd">Ekle</button></div>
  </div>
  <div class="card"><h2>Spor</h2>
    <span class="lb">Spor günleri</span>
    <div class="chips">${GUN_KISA.map((g, i) => `<button class="chip" type="button" data-act="sporGun" data-i="${i}" aria-pressed="${r.sporGun.includes(i)}">${g}</button>`).join("")}</div>
    <div class="field"><label class="lb" for="sporTur">Ne yapıyorsun?</label><input id="sporTur" value="${esc(r.sporTur)}" data-chg="sporTur" placeholder="Örn. pilates, yürüyüş"></div>
    <p class="hint">Nöbet günlerinde spor görevi gösterilmez.</p>
  </div>
  <div class="card"><h2>Günlük hedefler</h2>
    <div class="row between"><span>Su (bardak)</span><div class="stepper"><button type="button" data-act="hedef" data-k="suHedef" data-d="-1">−</button><b>${r.suHedef}</b><button type="button" data-act="hedef" data-k="suHedef" data-d="1">+</button></div></div>
    <div class="row between"><span>Kitap (sayfa)</span><div class="stepper"><button type="button" data-act="hedef" data-k="kitapHedef" data-d="-5">−</button><b>${r.kitapHedef}</b><button type="button" data-act="hedef" data-k="kitapHedef" data-d="5">+</button></div></div>
  </div>
  <button class="btn soft block" type="button" data-act="go" data-p="hazirlik">Nöbet hazırlık listesini düzenle</button>`;
} };
ACT.rutinTur = (b) => { rutinTur = b.dataset.v; rerender(); };
ACT.rutinAdd = () => { const v = val("rutinYeni"); if(!v) return; data.rutin.gorev[rutinTur].push(v); save(); rerender(); };
ACT.rutinDel = (b) => { data.rutin.gorev[rutinTur].splice(+b.dataset.i, 1); save(); rerender(); };
ACT.sporGun = (b) => { const i = +b.dataset.i, a = data.rutin.sporGun, k = a.indexOf(i); if(k >= 0) a.splice(k, 1); else a.push(i); save(); rerender(); };
ACT.sporTur = (el) => { data.rutin.sporTur = el.value.trim(); save(); };
ACT.hedef = (b) => { const k = b.dataset.k; data.rutin[k] = Math.max(k === "suHedef" ? 1 : 0, Math.min(k === "suHedef" ? 16 : 200, data.rutin[k] + +b.dataset.d)); save(); rerender(); };
P.hazirlik = { t: "Nöbet hazırlığı", parent: "rutin", tab: "bugun", r: () => `
  <div class="card"><p class="muted small">Ertesi gün nöbetin olduğunda Bugün ekranında bu liste çıkar.</p>
    <div class="list">${data.hazirlik.map((x, i) => `<div class="li"><span class="grow">${esc(x)}</span><button class="x" type="button" data-act="hzDel" data-i="${i}" aria-label="Sil">✕</button></div>`).join("")}</div>
    <div class="row"><input id="hzYeni" placeholder="Yeni madde"><button class="btn small" type="button" data-act="hzAdd">Ekle</button></div>
  </div>` };
ACT.hzAdd = () => { const v = val("hzYeni"); if(!v) return; data.hazirlik.push(v); save(); rerender(); };
ACT.hzDel = (b) => { data.hazirlik.splice(+b.dataset.i, 1); save(); rerender(); };

/* ---------- 8. TAKVİM: vardiya, izin, rapor ve aylık saat ---------- */
/* Resmi tatiller: [gün oranı, ad]. 1 = tam gün, 0.5 = arife (13.00'ten sonra tatil).
   Kaynak: 2429 sayılı Kanun ve Diyanet takvimi; 2026–2027 için doğrulandı. Sonraki yıllar Takvim ayarlarından eklenir. */
const TATIL = {
  "2026-01-01": [1, "Yılbaşı"], "2026-03-19": [0.5, "Ramazan Bayramı arifesi"], "2026-03-20": [1, "Ramazan Bayramı 1. gün"], "2026-03-21": [1, "Ramazan Bayramı 2. gün"], "2026-03-22": [1, "Ramazan Bayramı 3. gün"],
  "2026-04-23": [1, "Ulusal Egemenlik ve Çocuk Bayramı"], "2026-05-01": [1, "Emek ve Dayanışma Günü"], "2026-05-19": [1, "Atatürk'ü Anma, Gençlik ve Spor Bayramı"],
  "2026-05-26": [0.5, "Kurban Bayramı arifesi"], "2026-05-27": [1, "Kurban Bayramı 1. gün"], "2026-05-28": [1, "Kurban Bayramı 2. gün"], "2026-05-29": [1, "Kurban Bayramı 3. gün"], "2026-05-30": [1, "Kurban Bayramı 4. gün"],
  "2026-07-15": [1, "Demokrasi ve Millî Birlik Günü"], "2026-08-30": [1, "Zafer Bayramı"], "2026-10-28": [0.5, "Cumhuriyet Bayramı arifesi"], "2026-10-29": [1, "Cumhuriyet Bayramı"],
  "2027-01-01": [1, "Yılbaşı"], "2027-03-08": [0.5, "Ramazan Bayramı arifesi"], "2027-03-09": [1, "Ramazan Bayramı 1. gün"], "2027-03-10": [1, "Ramazan Bayramı 2. gün"], "2027-03-11": [1, "Ramazan Bayramı 3. gün"],
  "2027-04-23": [1, "Ulusal Egemenlik ve Çocuk Bayramı"], "2027-05-01": [1, "Emek ve Dayanışma Günü"], "2027-05-15": [0.5, "Kurban Bayramı arifesi"], "2027-05-16": [1, "Kurban Bayramı 1. gün"], "2027-05-17": [1, "Kurban Bayramı 2. gün"],
  "2027-05-18": [1, "Kurban Bayramı 3. gün"], "2027-05-19": [1, "Kurban Bayramı 4. gün · Gençlik ve Spor Bayramı"], "2027-07-15": [1, "Demokrasi ve Millî Birlik Günü"], "2027-08-30": [1, "Zafer Bayramı"],
  "2027-10-28": [0.5, "Cumhuriyet Bayramı arifesi"], "2027-10-29": [1, "Cumhuriyet Bayramı"]
};
const tatil = (d) => (data && data.ozelTatil && data.ozelTatil[d]) || TATIL[d] || null;
const VARDIYA = {
  g7: { ad: "Gündüz 7 saat", kisa: "7", saat: 7, tip: "g", bas: "08:00" }, g8: { ad: "Gündüz 8 saat", kisa: "8", saat: 8, tip: "g", bas: "08:00" }, g12: { ad: "Gündüz 12 saat", kisa: "12", saat: 12, tip: "g", bas: "08:00" },
  k8: { ad: "Kan alma 8 saat", kisa: "8", saat: 8, tip: "k", bas: "08:00" },
  n12: { ad: "Gece 12 saat", kisa: "12", saat: 12, tip: "n", bas: "20:00" }, n16: { ad: "Gece 16 saat", kisa: "16", saat: 16, tip: "n", bas: "16:00" }, n24: { ad: "24 saat nöbet", kisa: "24", saat: 24, tip: "n", bas: "08:00" }
};
const IZIN_T = { yillik: { ad: "Yıllık izin", kisa: "Yİ" }, rapor: { ad: "Rapor", kisa: "R" }, diger: { ad: "Diğer izin", kisa: "İ" } };
const KOD_AD = (c) => (VARDIYA[c] || IZIN_T[c] || (c === "bos" ? { ad: "Boş gün" } : { ad: "" })).ad;
const tk = (k) => k === "s" ? data.takvimS : data.takvim;
function ka(k){
  data.kisiAyar = data.kisiAyar || {};
  return data.kisiAyar[k] = Object.assign({ gunluk: k === "s" ? 7 : 8, hak: {}, devir: {}, elle: {} }, data.kisiAyar[k] || {});
}
const vardiyaBas = (c) => (data.ayar.vardiyaSaat && data.ayar.vardiyaSaat[c]) || VARDIYA[c].bas;
const kisiAd = (k) => k === "s" ? (data.profil.es || "Süleyman") : (data.profil.ad || "Ben");
function migrateTakvim(){
  const es = { nobet: "n24", mesai: "g8", izin: "bos" };
  [data.takvim, data.takvimS].forEach((t) => Object.keys(t).forEach((d) => { if(es[t[d]]) t[d] = es[t[d]]; }));
  data.gunNot = data.gunNot || { ben: {}, s: {} };
}
function turOf(d, s){
  const t = s ? data.takvimS : data.takvim, c = t[d];
  if(VARDIYA[c]) return VARDIYA[c].tip === "n" ? "nobet" : "mesai";
  if(c) return "izin";
  const o = t[addDays(d, -1)]; if(VARDIYA[o] && VARDIYA[o].tip === "n") return "ertesi";
  return null;
}
const isHaftaIci = (d) => { const w = parseIso(d).getDay(); return w >= 1 && w <= 5; };
function aylikHesap(k, y, m){
  const t = tk(k), a = ka(k), nd = new Date(y, m + 1, 0).getDate(), anahtar = `${y}-${pad(m + 1)}`;
  const r = { isGunu: 0, tatilDus: 0, izinDus: 0, gerekenGun: 0, calisilan: 0, gunduz: 0, gece: 0, kan: 0, hs: 0, tatilCalisma: 0, izin: { yillik: 0, rapor: 0, diger: 0 } };
  for(let i = 1; i <= nd; i++){
    const d = `${anahtar}-${pad(i)}`, c = t[d], tt = tatil(d), hi = isHaftaIci(d);
    if(hi){ r.isGunu++; const kalan = 1 - (tt ? tt[0] : 0); r.tatilDus += tt ? tt[0] : 0; if(IZIN_T[c]){ r.izinDus += kalan; r.izin[c] += kalan; } else r.gerekenGun += kalan; }
    if(VARDIYA[c]){ r.calisilan += VARDIYA[c].saat; const tp = VARDIYA[c].tip; tp === "n" ? r.gece++ : tp === "k" ? r.kan++ : r.gunduz++; if(!hi) r.hs++; if(tt) r.tatilCalisma++; }
  }
  r.gunluk = a.gunluk; r.otomatik = Math.round(r.gerekenGun * a.gunluk * 10) / 10;
  r.elle = a.elle[anahtar]; r.gereken = (r.elle !== undefined && r.elle !== "") ? +r.elle : r.otomatik;
  r.fark = Math.round((r.calisilan - r.gereken) * 10) / 10;
  return r;
}
function yillikIzin(k, yil){
  const t = tk(k), a = ka(k); let kullanilan = 0, raporTakvim = 0, raporIs = 0;
  Object.keys(t).forEach((d) => { if(!d.startsWith(yil)) return; const tt = tatil(d), kalan = isHaftaIci(d) ? 1 - (tt ? tt[0] : 0) : 0;
    if(t[d] === "yillik") kullanilan += kalan; if(t[d] === "rapor"){ raporTakvim++; raporIs += kalan; } });
  const hak = a.hak[yil], devir = +a.devir[yil] || 0;
  return { hak, devir, kullanilan, kalan: hak === undefined || hak === "" ? null : +hak + devir - kullanilan, raporTakvim, raporIs };
}
const sayi = (n) => String(Math.round(n * 10) / 10).replace(".", ",");

let calAy = null, calKim = "ben", calMod = "vardiya", calFirca = null, izinTur = "yillik", izinBas = null;
function takvimKaydir(){
  const g = $("cpgrid"); if(!g) return; let x0 = null, y0 = null;
  g.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  g.addEventListener("touchend", (e) => { if(x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if(Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) ACT.calAy({ dataset: { d: dx < 0 ? 1 : -1 } }); }, { passive: true });
}
P.takvim = { t: "Takvim", after: () => { takvimKaydir(); listeKucukler(); }, r: () => {
  const now = new Date(); if(!calAy) calAy = [now.getFullYear(), now.getMonth()];
  const [y, m] = calAy, first = new Date(y, m, 1), startW = (first.getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate();
  const bugun = today(), k = calKim, o = k === "s" ? "ben" : "s", t = tk(k), ot = tk(o), notlar = (data.gunNot || {})[k] || {};
  const anahtar = `${y}-${pad(m + 1)}`, doluK = Object.keys(t).some((d) => d.startsWith(anahtar)), doluO = Object.keys(ot).some((d) => d.startsWith(anahtar));
  let cells = GUN_KISA.map((g) => `<div class="wd">${g}</div>`).join(""), pcells = "";
  for(let i = 0; i < startW; i++){ cells += '<div class="d out"></div>'; pcells += '<div class="pd bosluk"></div>'; }
  const ortak = [], ayTatil = [];
  for(let dd = 1; dd <= nd; dd++){
    const d = `${anahtar}-${pad(dd)}`, c = t[d], oc = ot[d], tt = tatil(d), ert = turOf(d, k === "s") === "ertesi";
    if(tt) ayTatil.push(d);
    const bosK = !VARDIYA[c] && (c || doluK), bosO = !VARDIYA[oc] && (oc || doluO); if(bosK && bosO && doluK && doluO && d >= bugun) ortak.push(d);
    const sec = izinBas === d;
    const v = VARDIYA[c], tur = v ? "v" + v.tip : IZIN_T[c] ? c : c === "bos" ? "bos" : "";
    const lbl = v ? `<span class="lbl">${v.tip === "n" ? MINI.ay : MINI.gunes}<b>${v.kisa}</b></span>` : IZIN_T[c] ? `<span class="lbl"><b class="kucuk">${c === "rapor" ? "Rapor" : "İzin"}</b></span>` : c === "bos" ? '<span class="lbl"><b class="kucuk">Boş</b></span>' : tt ? `<span class="lbl"><b class="kucuk">${tt[0] < 1 ? "arife" : "tatil"}</b></span>` : '<span class="lbl"></span>';
    const nokta = VARDIYA[oc] ? `<i class="v${VARDIYA[oc].tip}"></i>` : IZIN_T[oc] ? `<i class="${oc}"></i>` : "";
    const kap = v ? `<span class="cap v${v.tip}">${v.kisa}</span>` : IZIN_T[c] ? `<span class="cap ${c}">${c === "rapor" ? "R" : "İzin"}</span>` : c === "bos" ? '<span class="cap bos">boş</span>' : "";
    pcells += `<button type="button" class="pd ${d === bugun ? "bugun" : ""} ${tt ? "tatil" : ""} ${sec ? "sec" : ""} ${!isHaftaIci(d) ? "hs" : ""}" data-act="calTap" data-d="${d}"><span class="pn">${dd}</span>${kap}<span class="pdot">${nokta}${notlar[d] ? '<i class="not"></i>' : ""}</span></button>`;
  }
  const h = aylikHesap(k, y, m), yi = yillikIzin(k, String(y));
  const firca = (c, l, cls) => `<button class="chip ${cls || ""}" type="button" data-act="calFirca" data-v="${c}" aria-pressed="${calFirca === c}">${l}</button>`;
  const banner = calMod === "izin" ? `<div class="calband i-${izinTur}">${izinBas ? `<span><b>${esc(trShort(izinBas))}</b> seçildi. Şimdi bitiş gününe dokun.</span>` : `<span><b>${izinTur === "sil" ? "Silme" : IZIN_T[izinTur].ad}:</b> başlangıç gününe dokun.</span>`}<button type="button" data-act="calNormal">İptal</button></div>`
    : calMod === "hizli" ? `<div class="calband hizli"><div class="chips">${["g7", "g8", "g12", "k8", "n12", "n16", "n24"].map((c) => `<button class="chip v${VARDIYA[c].tip}" type="button" data-act="calFirca" data-v="${c}" aria-pressed="${calFirca === c}">${{ n: "Gece", k: "Kan alma", g: "Gündüz" }[VARDIYA[c].tip]} ${VARDIYA[c].kisa}</button>`).join("")}<button class="chip" type="button" data-act="calFirca" data-v="sil" aria-pressed="${calFirca === "sil"}">Sil</button></div><button type="button" data-act="calNormal">Bitti</button></div>` : "";
  return `
  <div class="calpro">
    <div class="cphead">
      <div class="cpbaslik"><h1>${AYLAR[m]}</h1><span>${y}</span></div>
      <div class="cpbtns"><button type="button" data-act="calAy" data-d="-1" aria-label="Önceki ay">‹</button><button type="button" data-act="calAy" data-d="1" aria-label="Sonraki ay">›</button><button type="button" class="kim" data-act="calKimDegis">${esc(kisiAd(k))}</button><button type="button" data-act="calMenu" aria-label="Seçenekler"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>
    </div>
    ${banner}
    <div class="cpwd">${["P", "S", "Ç", "P", "C", "C", "P"].map((g, i) => `<span class="${i > 4 ? "hs" : ""}">${g}</span>`).join("")}</div>
    <div class="cpgrid" id="cpgrid">${pcells}</div>
    <div class="cpalt">${anahtar !== bugun.slice(0, 7) ? '<button class="cpbugun" type="button" data-act="calBugun">Bugün</button>' : ""}<span><i class="vg"></i>${h.gunduz}</span>${h.kan ? `<span><i class="vk"></i>${h.kan}</span>` : ""}<span><i class="vn"></i>${h.gece}</span><span class="cpsaat"><b>${sayi(h.calisilan)}</b> / ${sayi(h.gereken)} saat</span></div>
  </div>

  ${listeKart(anahtar)}
  ${kanKart(k, y, m)}
  <div class="card"><div class="row between"><h2>${AYLAR[m]} mesaisi</h2><span class="pill">${esc(kisiAd(k))} · günlük ${h.gunluk} saat</span></div>
    <div class="grid3"><div class="stat2"><span>Çalışılması gereken</span><b>${sayi(h.gereken)}</b></div><div class="stat2"><span>Çalışılan</span><b>${sayi(h.calisilan)}</b></div><div class="stat2 ${h.fark > 0 ? "art" : h.fark < 0 ? "eks" : ""}"><span>${h.fark >= 0 ? "Fazla mesai" : "Eksik"}</span><b>${h.fark > 0 ? "+" : ""}${sayi(h.fark)}</b></div></div>
    <p class="small muted">${sayi(h.isGunu)} hafta içi gün${h.tatilDus ? ` − ${sayi(h.tatilDus)} resmi tatil` : ""}${h.izinDus ? ` − ${sayi(h.izinDus)} izin/rapor` : ""} = <b>${sayi(h.gerekenGun)} gün × ${h.gunluk} saat = ${sayi(h.otomatik)} saat</b>${h.elle !== undefined && h.elle !== "" ? ` · elle girilen: <b>${sayi(h.gereken)}</b>` : ""}</p>
    <p class="small">Gündüz ${h.gunduz}${h.kan ? ` · Kan alma ${h.kan}` : ""} · Gece ${h.gece}${h.hs ? ` · Hafta sonu ${h.hs}` : ""}${h.tatilCalisma ? ` · Resmi tatilde ${h.tatilCalisma}` : ""}${h.izin.yillik ? ` · Yıllık izin ${sayi(h.izin.yillik)}` : ""}${h.izin.rapor ? ` · Rapor ${sayi(h.izin.rapor)}` : ""}${h.izin.diger ? ` · Diğer izin ${sayi(h.izin.diger)}` : ""}</p>
    <div class="row"><input id="elleSaat" type="number" inputmode="decimal" placeholder="Hastanenin bildirdiği saat (isteğe bağlı)" value="${h.elle !== undefined ? esc(h.elle) : ""}"><button class="btn soft small" type="button" data-act="elleKaydet" data-ay="${anahtar}">Kaydet</button></div>
    <p class="hint">Boş bırakırsan uygulama hesaplar. Gece mesaisinin saatleri başladığı güne yazılır.</p></div>

  <div class="card"><div class="row between"><h2>${y} yıllık izin</h2><button class="btn ghost small" type="button" data-act="go" data-p="takvimAyar">Ayarla</button></div>
    ${yi.hak === undefined || yi.hak === "" ? `<p class="small muted">Yıllık izin hakkını <b>Ayarla</b>'dan gir, kullandıkların otomatik düşülsün.</p>` : `<div class="grid3"><div class="stat2"><span>Hak${yi.devir ? ` + ${sayi(yi.devir)} devir` : ""}</span><b>${sayi(+yi.hak + yi.devir)}</b></div><div class="stat2"><span>Kullanılan</span><b>${sayi(yi.kullanilan)}</b></div><div class="stat2 ${yi.kalan < 0 ? "eks" : "art"}"><span>Kalan</span><b>${sayi(yi.kalan)}</b></div></div>`}
    <p class="small muted">Bu yıl rapor: ${yi.raporTakvim} gün${yi.raporTakvim ? ` (${sayi(yi.raporIs)} iş günü)` : ""}</p></div>

  ${ayTatil.length ? `<div class="card"><h3>Bu ayın resmi tatilleri</h3>${ayTatil.map((d) => `<p class="small">• ${esc(trLong(d))}: ${esc(tatil(d)[1])}${tatil(d)[0] < 1 ? " (13.00'ten sonra)" : ""}</p>`).join("")}</div>` : ""}
  <div class="card"><h2>Ortak boş günleriniz</h2>
    ${ortak.length ? `<div class="chips">${ortak.map((d) => `<span class="chip on">${esc(trShort(d))} ${GUNLER[parseIso(d).getDay()].slice(0, 3)}</span>`).join("")}</div><button class="btn soft small" type="button" data-act="go" data-p="birlikte">Birlikte yapılacaklara bak</button>` : '<p class="muted small">İki takvim de bu ay için doldurulunca, ikinizin de çalışmadığı günler burada çıkar.</p>'}</div>
  <div class="grid2"><button class="btn soft" type="button" data-act="go" data-p="puantaj" data-arg="${anahtar}">${IC.list}Aylık çizelge</button><button class="btn soft" type="button" data-act="go" data-p="takvimAktar">${IC.calendar}Takvime aktar</button></div>
  <button class="btn ghost small" type="button" data-act="go" data-p="takvimAyar">Takvim ayarları: günlük saat, izin hakkı, vardiya saatleri</button>`;
} };
ACT.calKim = (b) => { calKim = b.dataset.v; izinBas = null; rerender(); };
ACT.calBugun = () => { const n = new Date(); calAy = [n.getFullYear(), n.getMonth()]; izinBas = null; rerender(); };
ACT.calKimDegis = () => { calKim = calKim === "s" ? "ben" : "s"; izinBas = null; $("overlay").innerHTML = ""; korumaliCiz(); };
ACT.calNormal = () => { calMod = "vardiya"; calFirca = null; izinBas = null; korumaliCiz(); };
ACT.calIzin = (b) => { calMod = "izin"; izinTur = b.dataset.v; izinBas = null; $("overlay").innerHTML = ""; korumaliCiz(); };
ACT.calHizli = () => { calMod = "hizli"; calFirca = "g8"; $("overlay").innerHTML = ""; korumaliCiz(); };
ACT.calGit = (b) => { $("overlay").innerHTML = ""; go(b.dataset.p, b.dataset.arg); };
ACT.calMenu = () => {
  const an = `${calAy[0]}-${pad(calAy[1] + 1)}`, o = calKim === "s" ? "ben" : "s";
  const it = (act, ic, l, s, extra) => `<button class="mitem" type="button" data-act="${act}" ${extra || ""}><span class="mic ${ic[0]}">${ic[1]}</span><span class="grow"><b>${l}</b>${s ? `<br><span class="small muted">${s}</span>` : ""}</span></button>`;
  $("overlay").innerHTML = `<div class="sheetwrap" data-act="sheetKapat"><div class="sheet">
    <div class="row between"><h2>Takvim</h2><button class="btn ghost small" type="button" data-act="sheetKapat2">Kapat</button></div>
    <div class="mlist">
      ${it("calIzin", ["yillik", MINI.cant], "Yıllık izin ekle", "Başlangıç ve bitiş gününe dokun", 'data-v="yillik"')}
      ${it("calIzin", ["rapor", MINI.arti], "Rapor ekle", "Hafta içi günler aylık saatten düşer", 'data-v="rapor"')}
      ${it("calIzin", ["diger", MINI.cant], "Diğer izin ekle", "İdari, mazeret, doğum izni vb.", 'data-v="diger"')}
      ${it("calIzin", ["bos", MINI.sil], "İzin ya da rapor sil", "", 'data-v="sil"')}
      ${it("calHizli", ["vg", MINI.simsek], "Hızlı mesai girişi", "Bir mesai seç, günlere dokun")}
      ${it("calKimDegis", ["vn", MINI.kisi], `${esc(kisiAd(o))} takvimine geç`, "")}
      ${it("calGit", ["diger", MINI.tablo], "Aylık çizelge", "Yazdır ya da paylaş", `data-p="puantaj" data-arg="${an}"`)}
      ${it("calGit", ["vg", MINI.zil], "iPhone Takvim'e aktar", "Nöbetten önceki akşam hatırlatsın", 'data-p="takvimAktar"')}
      ${it("calGit", ["bos", MINI.ayar], "Takvim ayarları", "Günlük saat, izin hakkı, isimler", 'data-p="takvimAyar"')}
    </div>
    <div class="legend"><span><i class="vg"></i>Gündüz</span><span><i class="vk"></i>Kan alma</span><span><i class="vn"></i>Gece</span><span><i class="yillik"></i>Yıllık izin</span><span><i class="rapor"></i>Rapor</span><span><i class="diger"></i>Diğer izin</span><span><i class="tatil"></i>Resmi tatil</span></div>
  </div></div>`;
};
const MINI = {
  gunes: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8L6 18M18 6l1.8-1.8"/></svg>',
  ay: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  cant: '<svg viewBox="0 0 24 24"><path d="M3 21h18M6 21V8l6-5 6 5v13M10 21v-5h4v5"/></svg>',
  arti: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
  sil: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  simsek: '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  kisi: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  tablo: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 10h18M9 10v10M15 10v10"/></svg>',
  zil: '<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/></svg>',
  ayar: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>'
};
ACT.calMod = (b) => { calMod = b.dataset.v; izinBas = null; rerender(); };
ACT.calFirca = (b) => { calFirca = b.dataset.v || null; rerender(); };
ACT.izinTur = (b) => { izinTur = b.dataset.v; rerender(); };
ACT.izinIptal = () => { izinBas = null; rerender(); };
ACT.calAy = (b) => { let [y, m] = calAy; m += +b.dataset.d; if(m < 0){ m = 11; y--; } if(m > 11){ m = 0; y++; } calAy = [y, m]; izinBas = null; rerender(); };
function korumaliCiz(){ const y = window.scrollY; rerender(); window.scrollTo(0, y); }
ACT.calTap = (b) => {
  const d = b.dataset.d, t = tk(calKim);
  if(calMod === "izin"){
    if(!izinBas){ izinBas = d; return korumaliCiz(); }
    let [a, z] = [izinBas, d].sort(); let n = 0, is = 0;
    for(let x = a; x <= z; x = addDays(x, 1)){ if(izinTur === "sil") delete t[x]; else t[x] = izinTur; n++; if(isHaftaIci(x) && !(tatil(x) && tatil(x)[0] === 1)) is++; }
    izinBas = null; calMod = "vardiya"; save(); korumaliCiz();
    toast(izinTur === "sil" ? `${n} gün temizlendi.` : `${trShort(a)}${a !== z ? " – " + trShort(z) : ""}: ${IZIN_T[izinTur].ad} (${is} iş günü)`);
    return;
  }
  if(calMod === "hizli" && calFirca){ if(calFirca === "sil") delete t[d]; else t[d] = calFirca; save(); return korumaliCiz(); }
  gunSheet(d, calKim);
};
function gunSheet(d, k){
  const t = tk(k), c = t[d], tt = tatil(d), nt = ((data.gunNot || {})[k] || {})[d] || "";
  const b = (code, l, cls) => `<button class="vbtn ${cls || ""}" type="button" data-act="gunSec" data-d="${d}" data-k="${k}" data-v="${code}" aria-pressed="${c === code}">${l}</button>`;
  $("overlay").innerHTML = `<div class="sheetwrap" data-act="sheetKapat"><div class="sheet">
    <div class="row between"><div><span class="eyebrow">${esc(kisiAd(k))}</span><h2>${esc(trLong(d))}</h2>${tt ? `<p class="small" style="color:var(--accent2)">${esc(tt[1])}${tt[0] < 1 ? " · yarım gün" : ""}</p>` : ""}</div><button class="btn ghost small" type="button" data-act="sheetKapat2">Kapat</button></div>
    <span class="lb">Gündüz</span><div class="vgrid">${b("g7", "7 saat", "vg")}${b("g8", "8 saat", "vg")}${b("g12", "12 saat", "vg")}</div>
    <span class="lb">Kan alma</span><div class="vgrid">${b("k8", "8 saat", "vk")}</div>
    <span class="lb">Gece</span><div class="vgrid">${b("n12", "12 saat", "vn")}${b("n16", "16 saat", "vn")}${b("n24", "24 saat", "vn")}</div>
    <span class="lb">Diğer</span><div class="vgrid">${b("bos", "Boş gün")}${b("yillik", "Yıllık izin", "i-yillik")}${b("rapor", "Rapor", "i-rapor")}${b("diger", "Diğer izin", "i-diger")}${c ? b("sil", "Temizle") : ""}</div>
    <div class="row"><input id="gunNotIn" placeholder="Not: örn. Ayşe'yle nöbet değiştim" value="${esc(nt)}"><button class="btn soft small" type="button" data-act="gunNotKaydet" data-d="${d}" data-k="${k}">Kaydet</button></div>
  </div></div>`;
}
ACT.sheetKapat = (b, e) => { if(e.target === b) $("overlay").innerHTML = ""; };
ACT.sheetKapat2 = () => { $("overlay").innerHTML = ""; };
ACT.gunSec = (b) => { const t = tk(b.dataset.k), v = b.dataset.v; if(v === "sil") delete t[b.dataset.d]; else t[b.dataset.d] = v; save(); $("overlay").innerHTML = ""; korumaliCiz(); };
ACT.gunNotKaydet = (b) => { data.gunNot = data.gunNot || { ben: {}, s: {} }; const g = data.gunNot[b.dataset.k] = data.gunNot[b.dataset.k] || {}, v = val("gunNotIn"); if(v) g[b.dataset.d] = v; else delete g[b.dataset.d]; save(); $("overlay").innerHTML = ""; korumaliCiz(); toast("Not kaydedildi."); };
ACT.elleKaydet = (b) => { const a = ka(calKim), v = val("elleSaat"); if(v === "") delete a.elle[b.dataset.ay]; else a.elle[b.dataset.ay] = +v.replace(",", "."); save(); korumaliCiz(); toast(v === "" ? "Otomatik hesaba dönüldü." : "Kaydedildi."); };

/* Kan alma istatistiği */
function kanKart(k, y, m){
  const hs = Array.from({ length: 12 }, (_, i) => aylikHesap(k, y, i)), aylar = hs.map((h) => h.kan), yil = aylar.reduce((a, b) => a + b, 0);
  if(!yil) return "";
  const calisilanAy = hs.filter((h) => h.calisilan > 0).length || 1, mx = Math.max(...aylar, 1), bu = aylar[m], ort = Math.round(yil / calisilanAy * 10) / 10;
  return `<div class="card kankart"><div class="row between"><h2>Kan alma</h2><span class="pill">${esc(kisiAd(k))}</span></div>
    <div class="grid3"><div class="stat2"><span>${AYLAR[m]}</span><b>${bu} gün</b></div><div class="stat2"><span>${y} toplam</span><b>${yil} gün</b></div><div class="stat2"><span>Çalışılan ay ort.</span><b>${sayi(ort)}</b></div></div>
    <div class="kanbar">${aylar.map((x, i) => `<div class="${i === m ? "su" : ""}"><i style="height:${x / mx * 100}%"></i><b>${x || ""}</b><span>${AYLAR[i].slice(0, 3)}</span></div>`).join("")}</div>
    <p class="hint">Kan alma biriminde herkesin eşit çalışması gerektiği için aylara göre dağılım burada görünür. Saatler gündüz mesaisi gibi toplam saate eklenir.</p></div>`;
}

/* Aylık çalışma listeleri arşivi (fotoğraf ve PDF, şifreli) */
const LISTE_MAX_PDF = 20 * 1024 * 1024;
function listeKart(an){
  const L = (data.listeler || {})[an] || [], [y, m] = an.split("-").map(Number);
  return `<div class="card listekart"><div class="row between"><h2>${AYLAR[m - 1]} listeleri</h2><button class="btn soft small" type="button" data-act="listeSec" data-an="${an}">${IC.plus}Ekle</button></div>
    <input type="file" id="listeIn" accept="image/*,application/pdf" multiple hidden data-chg="listeEkle" data-an="${an}"><p class="msg" id="listeMsg"></p>
    ${L.length ? `<div class="listegrid">${L.map((x, i) => x.tur === "pdf" ? `<button type="button" class="lthumb pdf" data-act="listeAc" data-an="${an}" data-i="${i}"><span class="pdfic">PDF</span><small>${esc(x.ad)}</small></button>` : `<button type="button" class="lthumb" data-act="listeAc" data-an="${an}" data-i="${i}" data-id="${x.id}"><span class="yuk"></span></button>`).join("")}</div>` : `<p class="muted small">Bu ayın çalışma listesinin fotoğrafını ya da PDF'ini ekle, ${AYLAR[m - 1]} takviminde saklansın.</p>`}</div>`;
}
async function listeKucukler(){
  for(const el of document.querySelectorAll(".lthumb[data-id]")){ const id = el.dataset.id; try { if(!albumKucukUrl[id]) albumKucukUrl[id] = await fotoCoz(id + "_k"); if(el.isConnected && albumKucukUrl[id]) el.style.backgroundImage = `url("${albumKucukUrl[id]}")`; } catch(e){} }
}
ACT.listeSec = () => $("listeIn").click();
ACT.listeEkle = async (el) => {
  const an = el.dataset.an, D = data.listeler = data.listeler || {}, L = D[an] = D[an] || []; let n = 0;
  for(const f of [...el.files]){
    say("listeMsg", "", `Ekleniyor… ${n + 1}`);
    try {
      const id = uid("ls");
      if(f.type === "application/pdf" || /\.pdf$/i.test(f.name)){
        if(f.size > LISTE_MAX_PDF){ toast(`${f.name} çok büyük (en fazla 20 MB).`); continue; }
        await fotoPut(id, await encBytes(key, await f.arrayBuffer())); L.push({ id, tur: "pdf", ad: f.name.replace(/\.pdf$/i, ""), t: today() });
      } else {
        const buyuk = await processImage(f, 2400), kucuk = await processImage(f, 360);
        await fotoPut(id, await encBytes(key, await buyuk.arrayBuffer())); await fotoPut(id + "_k", await encBytes(key, await kucuk.arrayBuffer()));
        L.push({ id, tur: "img", ad: f.name, t: today() });
      }
      n++;
    } catch(e){}
  }
  await save(); toast(`${n} dosya eklendi.`); korumaliCiz();
};
let listeZoom = 1, listeUrl = null;
ACT.listeAc = async (b) => {
  const an = b.dataset.an, i = +b.dataset.i, x = data.listeler[an][i];
  const r = await fotoGet(x.id); if(!r) return toast("Dosya bulunamadı.");
  const buf = await decBytes(key, r.iv, r.ct);
  if(x.tur === "pdf"){
    const file = new File([buf], (x.ad || "liste") + ".pdf", { type: "application/pdf" });
    listeUrl && URL.revokeObjectURL(listeUrl); listeUrl = URL.createObjectURL(file);
    $("overlay").innerHTML = `<div class="sheetwrap" data-act="sheetKapat"><div class="sheet"><div class="row between"><h2>${esc(x.ad)}</h2><button class="btn ghost small" type="button" data-act="sheetKapat2">Kapat</button></div>
      <p class="muted small">PDF · ${esc(trShort(x.t))} tarihinde eklendi</p>
      <a class="btn block" href="${listeUrl}" target="_blank" rel="noopener">${IC.book}PDF'i aç</a>
      <button class="btn soft block" type="button" data-act="listePaylas" data-an="${an}" data-i="${i}">${IC.share}Paylaş / Dosyalar'a kaydet</button>
      <button class="btn danger" type="button" data-act="listeSil" data-an="${an}" data-i="${i}">Sil</button></div></div>`;
    ACT._listeDosya = file; return;
  }
  listeUrl && URL.revokeObjectURL(listeUrl); listeUrl = URL.createObjectURL(new Blob([buf], { type: "image/jpeg" })); listeZoom = 1;
  $("overlay").innerHTML = `<div class="viewer2"><div class="row between"><span class="eyebrow" style="color:#fff">${esc(trShort(x.t))} · ${i + 1}/${data.listeler[an].length}</span><button class="btn small" type="button" data-act="listeKapat">Kapat</button></div>
    <div class="lzoom" id="lzoom"><img id="lzImg" src="${listeUrl}" alt="" style="width:100%"></div>
    <div class="grid3"><button class="btn soft" type="button" data-act="listeYak" data-d="-1">−</button><button class="btn danger" type="button" data-act="listeSil" data-an="${an}" data-i="${i}">Sil</button><button class="btn soft" type="button" data-act="listeYak" data-d="1">+</button></div></div>`;
};
ACT.listeYak = (b) => { listeZoom = Math.max(1, Math.min(4, listeZoom + +b.dataset.d * 0.75)); $("lzImg").style.width = listeZoom * 100 + "%"; };
ACT.listeKapat = () => { $("overlay").innerHTML = ""; listeUrl && URL.revokeObjectURL(listeUrl); listeUrl = null; };
ACT.listePaylas = async () => { const f = ACT._listeDosya; try { if(navigator.canShare && navigator.canShare({ files: [f] })) return await navigator.share({ files: [f] }); } catch(e){ if(e && e.name === "AbortError") return; } const a = document.createElement("a"); a.href = listeUrl; a.download = f.name; a.click(); };
ACT.listeSil = (b) => confirmTwice(b, "Emin misin?", async () => {
  const an = b.dataset.an, L = data.listeler[an], x = L[+b.dataset.i];
  await fotoDel(x.id).catch(() => {}); await fotoDel(x.id + "_k").catch(() => {}); L.splice(+b.dataset.i, 1); if(!L.length) delete data.listeler[an];
  await save(); ACT.listeKapat(); korumaliCiz(); toast("Silindi.");
});

/* Takvim ayarları */
P.takvimAyar = { t: "Takvim ayarları", parent: "takvim", tab: "takvim", r: () => {
  const yil = String(calAy ? calAy[0] : new Date().getFullYear()), sonraki = String(+yil + 1);
  const kisi = (k) => { const a = ka(k); return `<div class="card"><h2>${esc(kisiAd(k))}</h2>
    <div class="field"><label class="lb">Günlük mesai saati</label><div class="seg">${[7, 8].map((s) => `<button type="button" data-act="gunlukSec" data-k="${k}" data-v="${s}" aria-pressed="${a.gunluk === s}">${s} saat</button>`).join("")}</div></div>
    ${[yil, sonraki].map((y) => `<div class="grid2"><div class="field"><label class="lb">${y} izin hakkı (gün)</label><input type="number" inputmode="decimal" value="${a.hak[y] ?? ""}" data-chg="hakKaydet" data-k="${k}" data-y="${y}" placeholder="örn. 20"></div><div class="field"><label class="lb">Önceki yıldan devir</label><input type="number" inputmode="decimal" value="${a.devir[y] ?? ""}" data-chg="devirKaydet" data-k="${k}" data-y="${y}" placeholder="0"></div></div>`).join("")}</div>`; };
  const ot = data.ozelTatil || {};
  return `<div class="card"><h2>İsimler</h2><div class="grid2"><div class="field"><label class="lb" for="adBen">Bu telefonun sahibi</label><input id="adBen" value="${esc(data.profil.ad || "")}" data-chg="pAd"></div><div class="field"><label class="lb" for="adEs">Eşi</label><input id="adEs" value="${esc(data.profil.es || "Süleyman")}" data-chg="esAd"></div></div></div>
  ${kisi("ben")}${kisi("s")}
  <div class="card"><h2>Vardiya başlangıç saatleri</h2><p class="muted small">Takvime aktarma ve hatırlatmalar bu saatlere göre olur.</p>
    <div class="grid2">${Object.entries(VARDIYA).map(([c, v]) => `<div class="field"><label class="lb">${v.ad}</label><input type="time" value="${vardiyaBas(c)}" data-chg="vSaat" data-c="${c}"></div>`).join("")}</div></div>
  <div class="card"><h2>Resmi tatil ya da idari izin ekle</h2><p class="muted small">2026 ve 2027 tatilleri hazır. Sonradan ilan edilen idari izinleri ya da sonraki yılların bayramlarını buraya ekle.</p>
    <div class="grid2"><input id="otTarih" type="date"><select id="otOran"><option value="1">Tam gün</option><option value="0.5">Yarım gün</option></select></div><input id="otAd" placeholder="Adı: örn. İdari izin"><button class="btn soft small" type="button" data-act="otEkle">Ekle</button>
    ${Object.keys(ot).sort().map((d) => `<div class="li"><span class="grow small">${esc(trLong(d))} · ${esc(ot[d][1])}${ot[d][0] < 1 ? " (yarım)" : ""}</span><button class="x" type="button" data-act="otSil" data-d="${d}" aria-label="Sil">✕</button></div>`).join("")}</div>`;
} };
ACT.esAd = (el) => { data.profil.es = el.value.trim() || "Süleyman"; save(); };
ACT.gunlukSec = (b) => { ka(b.dataset.k).gunluk = +b.dataset.v; save(); rerender(); };
ACT.hakKaydet = (el) => { const a = ka(el.dataset.k); if(el.value === "") delete a.hak[el.dataset.y]; else a.hak[el.dataset.y] = +el.value; save(); toast("Kaydedildi."); };
ACT.devirKaydet = (el) => { const a = ka(el.dataset.k); if(el.value === "") delete a.devir[el.dataset.y]; else a.devir[el.dataset.y] = +el.value; save(); toast("Kaydedildi."); };
ACT.vSaat = (el) => { data.ayar.vardiyaSaat = data.ayar.vardiyaSaat || {}; data.ayar.vardiyaSaat[el.dataset.c] = el.value; save(); };
ACT.otEkle = () => { const d = val("otTarih"); if(!d) return toast("Tarih seç."); data.ozelTatil = data.ozelTatil || {}; data.ozelTatil[d] = [+$("otOran").value, val("otAd") || "İdari izin"]; save(); rerender(); };
ACT.otSil = (b) => { delete data.ozelTatil[b.dataset.d]; save(); rerender(); };

/* Aylık çizelge (puantaj) */
P.puantaj = { t: "Aylık çizelge", parent: "takvim", tab: "takvim", r: (an) => {
  const [y, m] = an.split("-").map(Number), nd = new Date(y, m, 0).getDate(), hb = aylikHesap("ben", y, m - 1), hs = aylikHesap("s", y, m - 1);
  const hucre = (k, d) => { const c = tk(k)[d], n = ((data.gunNot || {})[k] || {})[d]; return `${c ? esc(KOD_AD(c)) : ""}${n ? `<br><span class="muted">${esc(n)}</span>` : ""}`; };
  let rows = ""; for(let i = 1; i <= nd; i++){ const d = `${an}-${pad(i)}`, tt = tatil(d); rows += `<tr class="${!isHaftaIci(d) ? "hs" : ""} ${tt ? "tt" : ""}"><td>${i} ${GUN_KISA[(parseIso(d).getDay() + 6) % 7]}${tt ? `<br><span class="muted">${esc(tt[1])}</span>` : ""}</td><td>${hucre("ben", d)}</td><td>${hucre("s", d)}</td></tr>`; }
  const top = (h) => `${sayi(h.calisilan)} / ${sayi(h.gereken)} saat<br><b>${h.fark > 0 ? "+" : ""}${sayi(h.fark)}</b>`;
  return `<div class="row between noprint"><h2>${AYLAR[m - 1]} ${y}</h2><div class="row"><button class="btn soft small" type="button" data-act="yazdir">Yazdır / PDF</button><button class="btn soft small" type="button" data-act="puantajPaylas" data-arg="${an}">Paylaş</button></div></div>
  <div class="card printable"><h2 class="onlyprint">${AYLAR[m - 1]} ${y} çalışma çizelgesi</h2><table class="tbl puantaj"><tr><th>Gün</th><th>${esc(kisiAd("ben"))}</th><th>Süleyman</th></tr>${rows}
    <tr class="toplam"><td>Çalışılan / gereken</td><td>${top(hb)}</td><td>${top(hs)}</td></tr>
    <tr class="toplam"><td>Gündüz / kan alma / gece</td><td>${hb.gunduz} / ${hb.kan} / ${hb.gece}</td><td>${hs.gunduz} / ${hs.kan} / ${hs.gece}</td></tr></table>
    <p class="tiny muted">Gereken saat: hafta içi iş günleri, resmi tatil ve izin/rapor günleri düşülerek, günlük ${hb.gunluk} (${esc(kisiAd("ben"))}) ve ${hs.gunluk} (Süleyman) saat üzerinden hesaplanmıştır. Kişisel takip amaçlıdır; resmî puantaj yerine geçmez.</p></div>`;
} };
ACT.yazdir = () => { try { window.print(); } catch(e){ toast("Yazdırma bu ekranda desteklenmiyor. Paylaş'ı dene."); } };
ACT.puantajPaylas = async (b) => {
  const an = b.dataset.arg, [y, m] = an.split("-").map(Number), nd = new Date(y, m, 0).getDate();
  const L = [`${AYLAR[m - 1]} ${y} çalışma çizelgesi`, ""]; for(let i = 1; i <= nd; i++){ const d = `${an}-${pad(i)}`, a = tk("ben")[d], s = tk("s")[d]; if(a || s) L.push(`${i} ${GUN_KISA[(parseIso(d).getDay() + 6) % 7]}: ${kisiAd("ben")} ${a ? KOD_AD(a) : "–"} · Süleyman ${s ? KOD_AD(s) : "–"}`); }
  ["ben", "s"].forEach((k) => { const h = aylikHesap(k, y, m - 1); L.push("", `${kisiAd(k)}: ${sayi(h.calisilan)} / ${sayi(h.gereken)} saat (${h.fark > 0 ? "+" : ""}${sayi(h.fark)})`); });
  const metin = L.join("\n");
  try { if(navigator.share){ await navigator.share({ text: metin }); return; } } catch(e){ if(e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(metin); toast("Çizelge kopyalandı."); } catch(e){ toast("Paylaşılamadı."); }
};

/* ---------- 9. SIKILDIM ---------- */
let sikSure = 15, sikEnerji = null, sikKat = "", sikOneri = null;
function onerHavuz(){
  const h = new Date().getHours(), gece = h >= 22 || h < 7;
  const en = sikEnerji || (turOf(today()) === "ertesi" || gece ? "y" : "n");
  const izinliE = en === "y" ? ["y"] : en === "n" ? ["y", "n"] : ["n", "e"];
  const all = ONERILER.concat(data.sik.kendi);
  return all.filter((o) => (!sikKat || o.kat === sikKat) && (sikSure === 0 || o.sure <= sikSure) && izinliE.includes(o.enerji) && !(gece && (o.kat === "ev" && o.sure > 5 || o.enerji === "e" || (o.kat === "sevdikler" && /ara|ziyaret/.test(o.metin)))));
}
function yeniOneri(){
  const havuz = onerHavuz(); if(!havuz.length){ sikOneri = null; return; }
  const son = new Set(data.sik.son);
  let aday = havuz.filter((o) => !son.has(o.id));
  if(!aday.length){ data.sik.son = []; aday = havuz; }
  const agirlik = aday.concat(aday.filter((o) => data.sik.fav.includes(o.id)));
  sikOneri = pick(agirlik);
  data.sik.son.push(sikOneri.id); if(data.sik.son.length > 240) data.sik.son.shift();
  save();
}
P.sikildim = { t: "Canım sıkılıyor", r: () => {
  const en = sikEnerji || (turOf(today()) === "ertesi" ? "y" : "n");
  return `
  <div class="card"><span class="lb">Ne kadar vaktin var?</span>
    <div class="seg">${[[5, "5 dk"], [15, "15 dk"], [60, "1 saat"], [0, "Fark etmez"]].map(([v, l]) => `<button type="button" data-act="sikSure" data-v="${v}" aria-pressed="${sikSure === v}">${l}</button>`).join("")}</div>
    <span class="lb">Enerjin nasıl?</span>
    <div class="seg">${[["y", "Yorgunum"], ["n", "Normalim"], ["e", "Enerjiğim"]].map(([v, l]) => `<button type="button" data-act="sikEnerji" data-v="${v}" aria-pressed="${en === v}">${l}</button>`).join("")}</div>
    <div class="scroller"><button class="chip" type="button" data-act="sikKat" data-v="" aria-pressed="${!sikKat}">Hepsi</button>${Object.entries(ONERI_KATEGORI).map(([k, l]) => `<button class="chip" type="button" data-act="sikKat" data-v="${k}" aria-pressed="${sikKat === k}">${l}</button>`).join("")}${data.sik.kendi.length ? `<button class="chip" type="button" data-act="sikKat" data-v="kendi" aria-pressed="${sikKat === "kendi"}">Benim fikirlerim</button>` : ""}</div>
  </div>
  ${sikOneri ? `<div class="idea"><span class="eyebrow">${esc(ONERI_KATEGORI[sikOneri.kat] || "Benim fikrim")} · ${sikOneri.sure} dk</span><p class="txt">${esc(sikOneri.metin)}</p>
    <div class="row"><button class="btn" type="button" data-act="sikYaptim">${IC.check}Yaptım</button><button class="btn soft" type="button" data-act="sikYeni">Başka bir şey</button><button class="heart" type="button" data-act="sikFav" aria-pressed="${data.sik.fav.includes(sikOneri.id)}" aria-label="Sevdim">${IC.heart}</button></div></div>`
  : `<div class="idea"><p class="txt">Sıkıldığında buraya gel. Sana uygun bir şey bulalım.</p><button class="btn block" type="button" data-act="sikYeni">${IC.dice}Bir öneri getir</button></div>`}
  <button class="btn soft block" type="button" data-act="filmOner">${IC.film}Film izlemek ister misin? Bir film öner</button>
  <p class="muted small" style="text-align:center">${onerHavuz().length} öneri arasından seçiliyor · bu ay ${Object.values(data.sik.yapildi).reduce((a, b) => a + b, 0)} öneri yaptın</p>
  <div class="card"><h2>Kendi fikrini ekle</h2>
    <input id="sikYeniMetin" placeholder="Örn. Balkondaki sardunyaları budamak">
    <div class="grid2"><select id="sikYeniSure"><option value="5">5 dk</option><option value="15" selected>15 dk</option><option value="60">1 saat</option></select><select id="sikYeniEn"><option value="y">Yorgunken de olur</option><option value="n" selected>Normal</option><option value="e">Enerji ister</option></select></div>
    <button class="btn soft" type="button" data-act="sikEkle">Ekle</button>
    ${data.sik.kendi.length ? `<div class="list">${data.sik.kendi.map((o, i) => `<div class="li"><span class="grow small">${esc(o.metin)}</span><button class="x" type="button" data-act="sikSil" data-i="${i}" aria-label="Sil">✕</button></div>`).join("")}</div>` : ""}
  </div>`;
} };
ACT.sikSure = (b) => { sikSure = +b.dataset.v; rerender(); };
ACT.sikEnerji = (b) => { sikEnerji = b.dataset.v; rerender(); };
ACT.sikKat = (b) => { sikKat = b.dataset.v; rerender(); };
ACT.sikYeni = () => { yeniOneri(); if(!sikOneri) toast("Bu seçimlere uygun öneri yok. Süreyi ya da enerjiyi değiştir."); rerender(); };
ACT.sikYaptim = () => { data.sik.yapildi[sikOneri.id] = (data.sik.yapildi[sikOneri.id] || 0) + 1; save(); celebrate("Aferin sana!"); sikOneri = null; rerender(); };
ACT.sikFav = (b) => { const f = data.sik.fav, i = f.indexOf(sikOneri.id); if(i >= 0) f.splice(i, 1); else f.push(sikOneri.id); save(); b.setAttribute("aria-pressed", String(i < 0)); };
ACT.sikEkle = () => { const m = val("sikYeniMetin"); if(!m) return; data.sik.kendi.push({ id: uid("k"), kat: "kendi", sure: +$("sikYeniSure").value, enerji: $("sikYeniEn").value, metin: m }); save(); toast("Fikrin eklendi."); rerender(); };
ACT.sikSil = (b) => { data.sik.kendi.splice(+b.dataset.i, 1); save(); rerender(); };

/* ---------- 10. MUTFAK ---------- */
let mutAra = "", mutEtiket = "", mutLimit = 40;
const tumTarifler = () => TARIFLER.concat(data.tarifler);
const tarifBul = (id) => tumTarifler().find((t) => t.id === id);
const FRAK = { 0.25: "¼", 0.5: "½", 0.75: "¾", 0.33: "⅓", 0.67: "⅔" };
function fmtQty(q){
  if(q >= 10) return String(Math.round(q));
  const w = Math.floor(q), f = Math.round((q - w) * 100) / 100;
  const fs = FRAK[f] || (f ? String(Math.round(f * 10) / 10).replace("0.", ",") : "");
  return w ? (FRAK[f] ? `${w}${fs}` : (f ? String(Math.round(q * 10) / 10).replace(".", ",") : String(w))) : (fs || "0");
}
function malzemeSatir(m, oran){
  const [metin, reyon] = m.split("|"), mm = metin.match(/^([\d.\/]+)\s+(.*)$/);
  if(!mm) return { yazi: metin, reyon: reyon || "D", ad: metin };
  let q = mm[1].includes("/") ? mm[1].split("/").reduce((a, b) => a / b) : parseFloat(mm[1]);
  q = q * oran; return { yazi: `${fmtQty(q)} ${mm[2]}`, reyon: reyon || "D", ad: mm[2] };
}
P.mutfak = { t: "Mutfak", r: () => {
  let list = tumTarifler();
  if(mutEtiket === "fav") list = list.filter((t) => (data.tarifNot[t.id] || {}).fav);
  else if(mutEtiket === "benim") list = data.tarifler.slice();
  else if(mutEtiket) list = list.filter((t) => t.etiket.includes(mutEtiket));
  if(mutAra){ const q = mutAra.toLocaleLowerCase("tr"); list = list.filter((t) => (t.ad + " " + t.malz.join(" ")).toLocaleLowerCase("tr").includes(q)); }
  const tools = [["elimde", "Elimde ne var?", IC.pot], ["menuPlan", "Haftalık menü", IC.calendar], ["alisveris", "Alışveriş", IC.bag], ["dondurucu", "Dondurucu", IC.snow], ["zamanlayici", "Zamanlayıcı", IC.clock], ["olcu", "Ölçü çevirici", IC.scale], ["mevsim", "Mevsim", IC.leaf], ["tarifEkle", "Tarif ekle", IC.plus]];
  return `
  <div class="quick">${tools.map(([p, l, i]) => `<button type="button" data-act="go" data-p="${p}">${i}${l}</button>`).join("")}</div>
  <button class="btn block" type="button" data-act="nePisirsem">${IC.dice}Bugün ne pişirsem?</button>
  <input id="mutAra" type="search" placeholder="Tarif ya da malzeme ara" value="${esc(mutAra)}" data-inp="mutAra">
  <div class="scroller"><button class="chip" type="button" data-act="mutEt" data-v="" aria-pressed="${!mutEtiket}">Hepsi</button><button class="chip" type="button" data-act="mutEt" data-v="fav" aria-pressed="${mutEtiket === "fav"}">♥ Favoriler</button>${data.tarifler.length ? `<button class="chip" type="button" data-act="mutEt" data-v="benim" aria-pressed="${mutEtiket === "benim"}">Benim tariflerim</button>` : ""}${Object.entries(ETIKET_AD).map(([k, l]) => `<button class="chip" type="button" data-act="mutEt" data-v="${k}" aria-pressed="${mutEtiket === k}">${l}</button>`).join("")}</div>
  <p class="muted small">${list.length} tarif${mutEtiket || mutAra ? "" : " · çoğu sağlıklı pişirme yöntemleriyle"}</p>
  <div class="rgrid" id="rgrid">${list.slice(0, mutLimit).map(rcard).join("") || '<div class="empty">Bu filtrede tarif yok.</div>'}</div>
  ${list.length > mutLimit ? `<button class="btn soft block" type="button" data-act="mutDaha">${Math.min(40, list.length - mutLimit)} tarif daha göster</button>` : ""}`;
} };
const rcard = (t) => { const n = data.tarifNot[t.id] || {}; return `<button class="rcard" type="button" data-act="go" data-p="tarif" data-arg="${t.id}" style="${yemekStil(t)}"><span class="rtop">${yemekIc(t)}${n.fav ? '<i class="rfav">♥</i>' : ""}</span><span class="rbody"><span class="n">${esc(t.ad)}</span><span class="m"><b>${t.sure} dk</b> · ${t.porsiyon} kişilik${n.puan ? ` · <span class="yild">${"★".repeat(n.puan)}</span>` : ""}</span></span></button>`; };
ACT.mutDaha = () => { mutLimit += 40; rerender(); };
ACT.mutAra = (el) => { mutAra = el.value; mutLimit = 40; const pos = el.selectionStart; rerender(); const n = $("mutAra"); n.focus(); n.setSelectionRange(pos, pos); };
ACT.mutEt = (b) => { mutEtiket = b.dataset.v; mutLimit = 40; rerender(); };
let oneriGecmis = [];
function pisirHavuz(){
  const t = turOf(today()), ay = new Date().getMonth();
  let havuz = tumTarifler().filter((x) => x.etiket.some((e) => ["ana", "sebze", "bakliyat", "corba"].includes(e)));
  if(t === "nobet") havuz = tumTarifler().filter((x) => x.etiket.includes("nobet"));
  else if(t === "ertesi") havuz = havuz.filter((x) => x.etiket.includes("pratik") || x.etiket.includes("corba"));
  else if(data.rutin.sporGun.includes((new Date().getDay() + 6) % 7)) havuz = havuz.filter((x) => x.etiket.includes("spor")).concat(havuz.slice(0, 5));
  const mevsimSebze = MEVSIM[ay][1].split(", "), uygun = havuz.filter((x) => x.malz.some((m) => mevsimSebze.some((s) => m.toLocaleLowerCase("tr").includes(s))));
  return { havuz, uygun, t };
}
ACT.nePisirsem = () => {
  const { havuz, uygun, t } = pisirHavuz(), taze = (L) => L.filter((x) => !oneriGecmis.includes(x.id));
  let aday = Math.random() < .6 && taze(uygun).length ? taze(uygun) : taze(havuz);
  if(!aday.length){ oneriGecmis = []; aday = havuz; }
  const sec = pick(aday); oneriGecmis.push(sec.id); if(oneriGecmis.length > 60) oneriGecmis.shift();
  $("overlay").innerHTML = `<div class="sheetwrap" data-act="sheetKapat"><div class="sheet oneri">
    <div class="row between"><span class="eyebrow">${t === "nobet" ? "Nöbete götürülebilir" : t === "ertesi" ? "Nöbet ertesi için pratik" : "Bugünün önerisi"}</span><button class="btn ghost small" type="button" data-act="sheetKapat2">Kapat</button></div>
    <div class="rhero kucuk" style="${yemekStil(sec)}"><div class="rhic">${yemekIc(sec)}</div><span class="rkat">${esc(ETIKET_AD[yemekKat(sec)] || "")}</span><h1>${esc(sec.ad)}</h1>
      <div class="rmeta"><span>${MINI_SAAT}${sec.sure} dk</span><span>${sec.malz.length} malzeme</span><span>${sec.porsiyon} kişilik</span></div></div>
    <p class="small muted">${esc(sec.malz.slice(0, 5).map((m) => malzemeSatir(m, 1).ad.replace(/^(adet|su bardağı|çay bardağı|yemek kaşığı|tatlı kaşığı|çay kaşığı|g|kg|ml|litre|demet|avuç|tutam|diş|dal|dilim|paket|kutu|kase|parça|fincan|yaprak)\s+/, "")).join(", "))}${sec.malz.length > 5 ? "…" : ""}</p>
    <div class="grid2"><button class="btn soft" type="button" data-act="nePisirsem">${IC.dice}Başka öner</button><button class="btn" type="button" data-act="oneriAc" data-id="${sec.id}">Tarifi aç</button></div>
  </div></div>`;
};
ACT.oneriAc = (b) => { $("overlay").innerHTML = ""; go("tarif", b.dataset.id); };


/* Tarif kategorisi: renk ve çizim */
const YEMEK_IC = {
  corba: '<svg viewBox="0 0 48 48"><path d="M6 22h36a18 18 0 0 1-36 0z" fill="rgba(255,255,255,.25)"/><path d="M6 22h36a18 18 0 0 1-36 0zM14 40h20M17 14c0-3 3-3 3-6M24 14c0-3 3-3 3-6M31 14c0-3 3-3 3-6"/></svg>',
  kahvalti: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="26" rx="17" ry="13" fill="rgba(255,255,255,.25)"/><ellipse cx="24" cy="26" rx="17" ry="13"/><circle cx="24" cy="26" r="6" fill="rgba(255,255,255,.55)"/><circle cx="24" cy="26" r="6"/></svg>',
  salata: '<svg viewBox="0 0 48 48"><path d="M6 24h36a18 18 0 0 1-36 0z" fill="rgba(255,255,255,.25)"/><path d="M6 24h36a18 18 0 0 1-36 0zM14 24c0-7 5-12 10-12M22 24c1-8 7-12 13-11M30 24c0-4 3-7 7-7"/></svg>',
  sebze: '<svg viewBox="0 0 48 48"><path d="M30 10c-12 2-20 12-20 26 14 0 24-8 26-20" fill="rgba(255,255,255,.25)"/><path d="M30 10c-12 2-20 12-20 26 14 0 24-8 26-20zM10 36l18-18M36 6l-6 4M38 12l-4-2"/></svg>',
  ana: '<svg viewBox="0 0 48 48"><path d="M8 20h32v10a10 10 0 0 1-10 10H18A10 10 0 0 1 8 30z" fill="rgba(255,255,255,.25)"/><path d="M8 20h32v10a10 10 0 0 1-10 10H18A10 10 0 0 1 8 30zM4 20h40M18 14c0-2 2-3 2-5M28 14c0-2 2-3 2-5"/></svg>',
  tatli: '<svg viewBox="0 0 48 48"><path d="M10 24h28v14H10z" fill="rgba(255,255,255,.25)"/><path d="M10 24h28v14H10zM10 30c5 3 9-3 14 0s9-3 14 0M24 24v-6M24 18c-2-2 0-5 0-6 0 1 2 4 0 6z"/></svg>',
  atistirmalik: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="15" fill="rgba(255,255,255,.25)"/><circle cx="24" cy="24" r="15"/><circle cx="19" cy="20" r="1.8"/><circle cx="28" cy="18" r="1.8"/><circle cx="29" cy="28" r="1.8"/><circle cx="19" cy="29" r="1.8"/></svg>',
  bakliyat: '<svg viewBox="0 0 48 48"><ellipse cx="18" cy="26" rx="8" ry="11" transform="rotate(-25 18 26)" fill="rgba(255,255,255,.25)"/><ellipse cx="18" cy="26" rx="8" ry="11" transform="rotate(-25 18 26)"/><ellipse cx="32" cy="22" rx="7" ry="10" transform="rotate(20 32 22)"/></svg>',
  tahil: '<svg viewBox="0 0 48 48"><path d="M24 42V12M24 18c-6-2-8-7-8-10 5 1 8 5 8 10zM24 18c6-2 8-7 8-10-5 1-8 5-8 10zM24 28c-6-2-8-7-8-10 5 1 8 5 8 10zM24 28c6-2 8-7 8-10-5 1-8 5-8 10z"/></svg>',
  nobet: '<svg viewBox="0 0 48 48"><rect x="8" y="16" width="32" height="22" rx="5" fill="rgba(255,255,255,.25)"/><rect x="8" y="16" width="32" height="22" rx="5"/><path d="M8 25h32M24 16v22M18 16v-4h12v4"/></svg>'
};
const YEMEK_RENK = { corba: ["#f6a25a", "#d4552a"], kahvalti: ["#f7cf5e", "#e0951a"], salata: ["#7fd08f", "#2f9a52"], sebze: ["#9ccd5a", "#4f8a22"], ana: ["#f07b6e", "#bf3a33"], tatli: ["#f39ab8", "#c2476f"], atistirmalik: ["#b79cf3", "#6f52c9"], bakliyat: ["#e2b073", "#a8682a"], tahil: ["#e8c47a", "#b5852f"], hamur: ["#e8c47a", "#b5852f"], nobet: ["#7fb0f0", "#2f6cc9"] };
const yemekKat = (t) => ["tatli", "corba", "kahvalti", "salata", "atistirmalik", "bakliyat", "tahil", "hamur", "sebze", "ana", "nobet"].find((k) => t.etiket.includes(k)) || "ana";
const yemekStil = (t) => { const r = YEMEK_RENK[yemekKat(t)]; return `--y1:${r[0]};--y2:${r[1]}`; };
const yemekIc = (t) => YEMEK_IC[yemekKat(t)] || YEMEK_IC[{ hamur: "tahil" }[yemekKat(t)]] || YEMEK_IC.ana;
const REYON_RENK = { S: "#4fae5f", E: "#d2413b", K: "#3a78d0", B: "#c89a3a", H: "#8a6bd6", F: "#c27a3a", D: "#2a9a9a" };
let porsiyon = {};
let malzTik = {};
P.tarif = { t: (id) => (tarifBul(id) || {}).ad || "Tarif", parent: "mutfak", tab: "mutfak", r: (id) => {
  const t = tarifBul(id); if(!t) return '<div class="empty">Tarif bulunamadı.</div>';
  const p = porsiyon[id] || t.porsiyon, oran = p / t.porsiyon, n = data.tarifNot[id] || {}, tk_ = malzTik[id] || {};
  const onemli = t.etiket.filter((e) => ["hafif", "protein", "lifli", "vejetaryen", "sekersiz", "nobet", "spor", "pratik"].includes(e)).slice(0, 4);
  return `
  <div class="rhero" style="${yemekStil(t)}">
    <div class="rhic">${yemekIc(t)}</div>
    <span class="rkat">${esc(ETIKET_AD[yemekKat(t)] || "")}</span>
    <h1>${esc(t.ad)}</h1>
    <div class="rmeta"><span>${MINI_SAAT}${t.sure} dk</span><span>${t.malz.length} malzeme</span><span>${t.adim.length} adım</span></div>
    ${onemli.length ? `<div class="retik">${onemli.map((e) => `<span>${esc(ETIKET_AD[e] || e)}</span>`).join("")}</div>` : ""}
    <button class="rfavbtn" type="button" data-act="tarifFav" data-id="${id}" aria-pressed="${!!n.fav}" aria-label="Favori">${IC.heart}</button>
  </div>
  <button class="pisirbtn" type="button" data-act="pisir" data-id="${id}" style="${yemekStil(t)}"><span>${MINI_ATES}</span><b>Pişirme modunu başlat</b><small>Ekran açık kalır, adım adım ilerlersin</small></button>
  <div class="card">
    <div class="row between"><h2>Malzemeler</h2><div class="stepper"><button type="button" data-act="pors" data-id="${id}" data-d="-1" aria-label="Azalt">−</button><b>${p}</b><button type="button" data-act="pors" data-id="${id}" data-d="1" aria-label="Arttır">+</button><span class="muted small">kişi</span></div></div>
    <div class="mlz">${t.malz.map((m, i) => { const ms = malzemeSatir(m, oran), mm = ms.yazi.match(/^([\d¼½¾⅓⅔,]+\s+(?:adet|su bardağı|çay bardağı|yemek kaşığı|tatlı kaşığı|çay kaşığı|g|kg|ml|litre|demet|avuç|tutam|diş|dal|dilim|paket|kutu|kase|parça|fincan|yaprak)?)\s*(.*)$/); return `<button type="button" class="mz ${tk_[i] ? "ok" : ""}" data-act="malzTik" data-id="${id}" data-i="${i}"><i style="background:${REYON_RENK[ms.reyon] || "#999"}"></i><span class="mq">${esc(mm ? mm[1] : "")}</span><span class="ma">${esc(mm ? mm[2] : ms.yazi)}</span></button>`; }).join("")}</div>
    <p class="hint">Hazırladığın malzemeye dokun, üstü çizilsin.</p>
    <div class="grid2"><button class="btn soft small" type="button" data-act="listeyeEkle" data-id="${id}">${IC.bag}Alışverişe ekle</button><button class="btn soft small" type="button" data-act="go" data-p="menuPlan">${IC.calendar}Menüye ekle</button></div></div>
  <div class="card"><h2>Hazırlanışı</h2><div class="tl" style="${yemekStil(t)}">${t.adim.map((a, i) => `<div class="tla"><span class="tln">${i + 1}</span><p>${esc(a)}</p></div>`).join("")}</div></div>
  <div class="card notkart"><h2>Deneme notlarım</h2>
    <div class="stars big">${[1, 2, 3, 4, 5].map((s) => `<button type="button" class="${(n.puan || 0) >= s ? "on" : ""}" data-act="tarifPuan" data-id="${id}" data-v="${s}" aria-label="${s} yıldız">★</button>`).join("")}</div>
    <textarea id="tarifNot" placeholder="Örn. Bir dahakine şekeri azalt" data-chg="tarifNotKaydet" data-id="${id}">${esc(n.not || "")}</textarea>
    <label class="toggle"><span>${esc(kisiAd("s"))} beğendi ♥</span><input type="checkbox" data-chg="tarifSB" data-id="${id}" ${n.sb ? "checked" : ""}></label>
  </div>
  ${t.hazir ? "" : `<button class="btn danger" type="button" data-act="tarifSil" data-id="${id}">Bu tarifi sil</button>`}`;
} };
const MINI_SAAT = '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>';
const MINI_ATES = '<svg viewBox="0 0 24 24"><path d="M12 22c4.4 0 7-2.9 7-6.5 0-4.5-4-6.5-4-11-2 1.5-5 4-5 8-1-1-1.5-2-1.5-3.5C6 11 5 13 5 15.5 5 19.1 7.6 22 12 22z"/></svg>';
ACT.malzTik = (b) => { const m = malzTik[b.dataset.id] = malzTik[b.dataset.id] || {}; m[b.dataset.i] = !m[b.dataset.i]; b.classList.toggle("ok", m[b.dataset.i]); };
const tnot = (id) => data.tarifNot[id] || (data.tarifNot[id] = {});
ACT.pors = (b) => { const t = tarifBul(b.dataset.id); porsiyon[t.id] = Math.max(1, Math.min(30, (porsiyon[t.id] || t.porsiyon) + +b.dataset.d)); rerender(); };
ACT.tarifFav = (b) => { const n = tnot(b.dataset.id); n.fav = !n.fav; save(); b.setAttribute("aria-pressed", String(n.fav)); if(n.fav) toast("Favorilere eklendi ♥"); };
ACT.tarifPuan = (b) => { const n = tnot(b.dataset.id); n.puan = n.puan === +b.dataset.v ? 0 : +b.dataset.v; save(); rerender(); };
ACT.tarifNotKaydet = (el) => { tnot(el.dataset.id).not = el.value; save(); toast("Not kaydedildi."); };
ACT.tarifSB = (el) => { tnot(el.dataset.id).sb = el.checked; save(); if(el.checked) toast("Not alındı: Süleyman beğendi."); };
ACT.tarifSil = (b) => confirmTwice(b, "Emin misin?", () => { data.tarifler = data.tarifler.filter((t) => t.id !== b.dataset.id); save(); go("mutfak"); });
function listeyeEkle(id, oran){
  const t = tarifBul(id); let n = 0;
  t.malz.forEach((m) => { const s = malzemeSatir(m, oran); if(/^su$|sıcak su|ılık su|soğuk su/.test(s.ad)) return;
    if(!data.alisveris.some((a) => a.ad === s.yazi && !a.alindi)){ data.alisveris.push({ id: uid("a"), ad: s.yazi, reyon: s.reyon, alindi: false, kaynak: t.ad }); n++; } });
  return n;
}
ACT.listeyeEkle = (b) => { const t = tarifBul(b.dataset.id); const n = listeyeEkle(t.id, (porsiyon[t.id] || t.porsiyon) / t.porsiyon); save(); toast(`${n} malzeme alışveriş listesine eklendi.`); };

/* Pişirme modu */
let wakeLock = null;
ACT.pisir = async (b) => {
  const t = tarifBul(b.dataset.id); let i = 0;
  try { wakeLock = await navigator.wakeLock?.request("screen"); } catch(e){ wakeLock = null; }
  const draw = () => {
    const adim = t.adim[i], dk = (adim.match(/(\d+)\s*dakika/) || [])[1], son = i === t.adim.length - 1;
    $("overlay").innerHTML = `<div class="cook2" style="${yemekStil(t)}">
      <div class="cbar">${t.adim.map((_, k) => `<i class="${k < i ? "ok" : k === i ? "su" : ""}"></i>`).join("")}</div>
      <div class="row between"><span class="cad">${yemekIc(t)}${esc(t.ad)}</span><button class="ckapat" type="button" data-act="pisirKapat" aria-label="Kapat">✕</button></div>
      <div class="cstep">
        <span class="cno">${i + 1}<small>/${t.adim.length}</small></span>
        <p class="ctxt">${esc(adim)}</p>
        ${dk ? `<button class="csayac ana" type="button" data-act="hizliSayac" data-m="${dk}" data-ad="${esc(t.ad)}">${MINI_SAAT}${dk} dakikalık sayacı başlat</button>` : ""}
        <div class="csayaclar">${[5, 10, 15, 20, 30].filter((m) => String(m) !== dk).map((m) => `<button class="csayac" type="button" data-act="hizliSayac" data-m="${m}" data-ad="${esc(t.ad)}">${m} dk</button>`).join("")}</div>
        ${i + 1 < t.adim.length ? `<p class="csonra"><b>Sıradaki:</b> ${esc(t.adim[i + 1])}</p>` : ""}
      </div>
      <div class="cnav"><button type="button" class="geri" data-act="pisirAdim" data-d="-1" ${i === 0 ? "disabled" : ""} aria-label="Önceki">‹</button><button type="button" class="ileri" data-act="pisirAdim" data-d="1">${son ? "Afiyet olsun ♥" : "Sonraki adım ›"}</button></div></div>`;
  };
  ACT.pisirAdim = (bb) => { const nx = i + +bb.dataset.d; if(nx >= t.adim.length){ ACT.pisirKapat(); celebrate("Afiyet olsun!"); return; } i = Math.max(0, nx); draw(); };
  draw();
};
ACT.pisirKapat = () => { $("overlay").innerHTML = ""; try { wakeLock && wakeLock.release(); } catch(e){} wakeLock = null; };

/* Zamanlayıcılar */
let timers = [], tickH = null, audioCtx = null;
function beep(){ try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach((s) => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(audioCtx.destination); g.gain.setValueAtTime(.2, audioCtx.currentTime + s); g.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + s + .3); o.start(audioCtx.currentTime + s); o.stop(audioCtx.currentTime + s + .3); }); } catch(e){} }
function addTimer(ad, dk){ try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume && audioCtx.resume(); } catch(e){} timers.push({ id: uid("z"), ad, bitis: Date.now() + dk * 60000, done: false }); toast(`${dk} dakikalık sayaç başladı.`); }
function startTimersTick(){ if(tickH) return; tickH = setInterval(() => {
  let ch = false; timers.forEach((z) => { if(!z.done && Date.now() >= z.bitis){ z.done = true; ch = true; beep(); toast(`Süre doldu: ${z.ad}`); } });
  if(cur.name === "zamanlayici" && $("main") && !$("overlay").innerHTML) document.querySelectorAll("[data-z]").forEach((el) => { const z = timers.find((x) => x.id === el.dataset.z); if(z) el.textContent = kalan(z); });
  if(ch && cur.name === "zamanlayici") rerender();
}, 1000); }
function stopTimersTick(){ clearInterval(tickH); tickH = null; timers = []; }
const kalan = (z) => { const s = Math.max(0, Math.round((z.bitis - Date.now()) / 1000)); return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; };
ACT.hizliSayac = (b) => addTimer(b.dataset.ad, +b.dataset.m);
P.zamanlayici = { t: "Zamanlayıcı", parent: "mutfak", tab: "mutfak", r: () => `
  <div class="card"><div class="grid2"><input id="zAd" placeholder="Ne pişiyor?"><input id="zDk" type="number" inputmode="numeric" placeholder="Dakika" min="1" max="600"></div>
    <div class="chips">${[3, 5, 10, 15, 20, 30, 45, 60].map((m) => `<button class="chip" type="button" data-act="zHizli" data-m="${m}">${m} dk</button>`).join("")}</div>
    <button class="btn" type="button" data-act="zEkle">Başlat</button>
    <p class="hint">Süre dolunca uygulama açıksa sesli uyarı verir. Telefonu kilitleyeceksen iPhone'un kendi Saat uygulamasındaki zamanlayıcıyı da kur.</p></div>
  <div class="timers">${timers.map((z) => `<div class="timer ${z.done ? "done" : ""}"><div><div class="t">${esc(z.ad)}</div><b data-z="${z.id}">${z.done ? "Bitti" : kalan(z)}</b></div><button class="btn ghost small" type="button" data-act="zSil" data-id="${z.id}">${z.done ? "Kapat" : "İptal"}</button></div>`).join("") || '<div class="empty">Çalışan sayaç yok.</div>'}</div>` };
ACT.zHizli = (b) => { addTimer(val("zAd") || "Sayaç", +b.dataset.m); rerender(); };
ACT.zEkle = () => { const m = +val("zDk"); if(!m) return toast("Dakika gir."); addTimer(val("zAd") || "Sayaç", m); rerender(); };
ACT.zSil = (b) => { timers = timers.filter((z) => z.id !== b.dataset.id); rerender(); };

/* Haftalık menü */
P.menuPlan = { t: "Haftalık menü", parent: "mutfak", tab: "mutfak", r: () => {
  const secBtn = (d, o, id) => { const t = id && tarifBul(id); return `<button class="pickbtn" type="button" data-act="go" data-p="menuSecici" data-arg="${d}|${o}">${t ? esc(t.ad) : '<span class="muted">Seç</span>'}</button>`; };
  let h = ""; for(let i = 0; i < 7; i++){ const d = addDays(today(), i), m = data.menu[d] || {}, t = turOf(d);
    h += `<div class="card"><div class="row between"><h3>${i === 0 ? "Bugün" : i === 1 ? "Yarın" : esc(trShort(d)) + " " + GUNLER[parseIso(d).getDay()]}</h3>${t ? turPill(t) : ""}</div>
      <div class="grid2"><div class="field"><span class="hint">Öğle / nöbet kutusu</span>${secBtn(d, "ogle", m.ogle)}</div><div class="field"><span class="hint">Akşam</span>${secBtn(d, "aksam", m.aksam)}</div></div></div>`; }
  return `<div class="grid2"><button class="btn" type="button" data-act="menuOner">${IC.dice}Boşları doldur</button><button class="btn soft" type="button" data-act="menuListe">${IC.bag}Malzemeleri listeye ekle</button></div>
    <p class="hint">Öneriler gün türüne göre gelir: nöbet günü taşınabilir yemekler, nöbet ertesi pratik yemekler, spor günü spor dostu tarifler.</p>${h}`;
} };
let secAra = "";
P.menuSecici = { t: "Yemek seç", parent: "menuPlan", tab: "mutfak", r: (arg) => {
  const [d, o] = arg.split("|"), q = secAra.toLocaleLowerCase("tr");
  let L = tumTarifler(); if(q) L = L.filter((t) => t.ad.toLocaleLowerCase("tr").includes(q) || t.etiket.some((e) => (ETIKET_AD[e] || "").toLocaleLowerCase("tr").includes(q)));
  return `<p class="muted small">${esc(trLong(d))} · ${o === "ogle" ? "öğle / nöbet kutusu" : "akşam"}</p>
  <input id="secAra" type="search" placeholder="Ara: örn. çorba, tavuk, nöbet" value="${esc(secAra)}" data-inp="secAraInp" data-arg="${arg}">
  <button class="btn ghost small" type="button" data-act="menuKoy" data-arg="${arg}" data-id="">Boş bırak</button>
  <div class="list">${L.slice(0, 60).map((t) => `<button class="li" type="button" data-act="menuKoy" data-arg="${arg}" data-id="${t.id}" style="background:none;border:0;border-bottom:1px solid var(--line);text-align:left;width:100%"><span class="grow"><span class="t">${esc(t.ad)}</span><span class="s"> · ${t.sure} dk</span></span></button>`).join("")}</div>
  ${L.length > 60 ? `<p class="hint">${L.length} sonuçtan ilk 60'ı gösteriliyor. Aramayı daralt.</p>` : ""}`;
} };
ACT.secAraInp = (el) => { secAra = el.value; const pos = el.selectionStart; rerender(); const n = $("secAra"); n.focus(); n.setSelectionRange(pos, pos); };
ACT.menuKoy = (b) => { const [d, o] = b.dataset.arg.split("|"); const m = data.menu[d] || (data.menu[d] = {}); m[o] = b.dataset.id; save(); secAra = ""; back(); };
ACT.menuSec = (el) => { const m = data.menu[el.dataset.d] || (data.menu[el.dataset.d] = {}); m[el.dataset.o] = el.value; save(); };
ACT.menuOner = () => {
  const kullan = new Set();
  for(let i = 0; i < 7; i++){ const d = addDays(today(), i), t = turOf(d), m = data.menu[d] || (data.menu[d] = {}); const wd = (parseIso(d).getDay() + 6) % 7;
    const sec = (filtre) => { let h = tumTarifler().filter(filtre).filter((x) => !kullan.has(x.id)); if(!h.length) h = tumTarifler().filter(filtre); const r = pick(h); kullan.add(r.id); return r.id; };
    const anaF = (x) => x.etiket.some((e) => ["ana", "sebze", "bakliyat"].includes(e));
    if(!m.ogle) m.ogle = sec(t === "nobet" ? (x) => x.etiket.includes("nobet") : (x) => x.etiket.includes("salata") || x.etiket.includes("corba") || x.etiket.includes("pratik"));
    if(!m.aksam) m.aksam = sec(t === "ertesi" ? (x) => anaF(x) && x.etiket.includes("pratik") || x.etiket.includes("corba") : data.rutin.sporGun.includes(wd) ? (x) => anaF(x) && x.etiket.includes("spor") : anaF);
  }
  save(); rerender(); toast("Haftanın menüsü hazır. İstediğini değiştirebilirsin.");
};
ACT.menuListe = () => { let n = 0; for(let i = 0; i < 7; i++){ const m = data.menu[addDays(today(), i)] || {}; ["ogle", "aksam"].forEach((o) => { if(m[o] && tarifBul(m[o])) n += listeyeEkle(m[o], 1); }); } save(); toast(`${n} malzeme listeye eklendi.`); };

/* Alışveriş */
P.alisveris = { t: "Alışveriş listesi", parent: "mutfak", tab: "mutfak", r: () => {
  const gr = {}; data.alisveris.forEach((a) => (gr[a.reyon] = gr[a.reyon] || []).push(a));
  const alinan = data.alisveris.filter((a) => a.alindi).length;
  return `<div class="card"><div class="row"><input id="alYeni" placeholder="Ekle: örn. 1 kg domates"><select id="alReyon" style="width:auto">${Object.entries(REYON_AD).map(([k, l]) => `<option value="${k}">${l.split(",")[0]}</option>`).join("")}</select></div><button class="btn small" type="button" data-act="alEkle">Ekle</button></div>
  ${Object.keys(REYON_AD).filter((k) => gr[k]).map((k) => `<div class="card"><span class="eyebrow">${REYON_AD[k]}</span><div class="list">${gr[k].map((a) => `<div class="li ${a.alindi ? "done" : ""}"><button class="check" type="button" role="checkbox" aria-checked="${a.alindi}" data-act="alTik" data-id="${a.id}">${IC.check}</button><span class="grow"><span class="t">${esc(a.ad)}</span>${a.kaynak ? `<span class="s"> · ${esc(a.kaynak)}</span>` : ""}</span><button class="x" type="button" data-act="alSil" data-id="${a.id}" aria-label="Sil">✕</button></div>`).join("")}</div></div>`).join("") || '<div class="empty">Liste boş. Tariflerden ya da haftalık menüden malzeme ekleyebilirsin.</div>'}
  ${data.alisveris.some((a) => !a.alindi) ? `<button class="btn" type="button" data-act="alPaylas">${IC.share}Listeyi gönder (WhatsApp, Mesajlar)</button>` : ""}
  ${alinan ? `<button class="btn ghost" type="button" data-act="alTemizle">Alınan ${alinan} ürünü temizle</button>` : ""}`;
} };
ACT.alEkle = () => { const v = val("alYeni"); if(!v) return; data.alisveris.push({ id: uid("a"), ad: v, reyon: $("alReyon").value, alindi: false }); save(); rerender(); };
ACT.alTik = (b) => { const a = data.alisveris.find((x) => x.id === b.dataset.id); a.alindi = !a.alindi; save(); rerender(); };
ACT.alSil = (b) => { data.alisveris = data.alisveris.filter((x) => x.id !== b.dataset.id); save(); rerender(); };
ACT.alPaylas = async () => {
  const gr = {}; data.alisveris.filter((a) => !a.alindi).forEach((a) => (gr[a.reyon] = gr[a.reyon] || []).push(a.ad));
  const metin = "Alışveriş listesi (" + trShort(today()) + ")\n" + Object.keys(REYON_AD).filter((k) => gr[k]).map((k) => `\n${REYON_AD[k]}:\n` + gr[k].map((x) => "• " + x).join("\n")).join("\n");
  try { if(navigator.share){ await navigator.share({ text: metin }); return; } } catch(e){ if(e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(metin); toast("Liste kopyalandı. WhatsApp'a yapıştırabilirsin."); } catch(e){ toast("Paylaşılamadı."); }
};
ACT.alTemizle = () => { data.alisveris = data.alisveris.filter((x) => !x.alindi); save(); rerender(); };

/* Dondurucu */
P.dondurucu = { t: "Dondurucu", parent: "mutfak", tab: "mutfak", r: () => {
  const L = data.dondurucu.slice().sort((a, b) => a.tarih.localeCompare(b.tarih));
  return `<div class="card"><input id="dAd" placeholder="Ne koydun? Örn. mercimek çorbası"><div class="grid2"><input id="dPors" type="number" inputmode="numeric" placeholder="Porsiyon" min="1"><input id="dTarih" type="date" value="${today()}"></div><button class="btn small" type="button" data-act="dEkle">Ekle</button></div>
  <div class="card">${L.length ? `<div class="list">${L.map((x) => { const g = daysBetween(x.tarih, today()); return `<div class="li"><div class="grow"><div class="t">${esc(x.ad)}</div><div class="s">${x.pors} porsiyon · ${g} gün önce${g > 60 ? ' · <b style="color:var(--warn)">bir an önce tüket</b>' : ""}</div></div><button class="btn ghost small" type="button" data-act="dAzalt" data-id="${x.id}">−1</button></div>`; }).join("")}</div>` : '<div class="empty">Dondurucu kaydı yok.</div>'}</div>
  <p class="hint">Uzun süre bekleyenler üstte görünür.</p>`;
} };
ACT.dEkle = () => { const a = val("dAd"); if(!a) return; data.dondurucu.push({ id: uid("d"), ad: a, pors: Math.max(1, +val("dPors") || 1), tarih: val("dTarih") || today() }); save(); rerender(); };
ACT.dAzalt = (b) => { const x = data.dondurucu.find((y) => y.id === b.dataset.id); x.pors--; if(x.pors <= 0) data.dondurucu = data.dondurucu.filter((y) => y !== x); save(); rerender(); };

/* Ölçü çevirici */
P.olcu = { t: "Ölçü çevirici", parent: "mutfak", tab: "mutfak", r: () => `
  <div class="card"><div class="grid2"><input id="oMiktar" type="number" inputmode="decimal" value="1" data-inp="olcuHesap"><select id="oBirim" data-chg="olcuHesap">${Object.keys(OLCU_ML).map((k) => `<option>${k}</option>`).join("")}</select></div>
    <select id="oMalz" data-chg="olcuHesap">${Object.keys(OLCU_YOGUNLUK).map((k) => `<option>${k}</option>`).join("")}</select>
    <p style="font-size:1.6rem;font-weight:700;font-family:var(--display)" id="oSonuc"></p>
    <p class="hint">Değerler yaklaşıktır. Su bardağı 200 ml kabul edilmiştir; un ve şekerin yoğunluğu elemeye ve bastırmaya göre değişir.</p></div>
  <div class="card"><h2>Hızlı tablo</h2><table class="tbl"><tr><th>Ölçü</th><th>Hacim</th></tr>${Object.entries(OLCU_ML).slice(0, 5).map(([k, v]) => `<tr><td>1 ${k}</td><td>${v} ml</td></tr>`).join("")}</table></div>`,
  after: () => ACT.olcuHesap() };
ACT.olcuHesap = () => { const m = parseFloat(($("oMiktar") || {}).value) || 0, ml = m * OLCU_ML[$("oBirim").value], g = ml * OLCU_YOGUNLUK[$("oMalz").value]; $("oSonuc").textContent = `≈ ${Math.round(g)} g · ${Math.round(ml)} ml`; };

/* Mevsim */
P.mevsim = { t: "Mevsim takvimi", parent: "mutfak", tab: "mutfak", r: () => { const ay = new Date().getMonth(); return MEVSIM.map(([a, s, m], i) => `<div class="card ${i === ay ? "tint" : "flat"}"><div class="row between"><h3>${a}</h3>${i === ay ? '<span class="pill">Bu ay</span>' : ""}</div><p class="small"><b>Sebze:</b> ${esc(s)}</p><p class="small"><b>Meyve:</b> ${esc(m)}</p></div>`).join("") + '<p class="hint">Türkiye geneli için yaklaşık bir rehberdir; bölgeye göre değişebilir.</p>'; } };

/* Tarif ekle */
P.tarifEkle = { t: "Yeni tarif", parent: "mutfak", tab: "mutfak", r: () => `
  <div class="card">
    <div class="field"><label class="lb" for="teAd">Tarifin adı</label><input id="teAd"></div>
    <div class="grid2"><div class="field"><label class="lb" for="tePors">Kaç kişilik</label><input id="tePors" type="number" inputmode="numeric" value="4"></div><div class="field"><label class="lb" for="teSure">Süre (dk)</label><input id="teSure" type="number" inputmode="numeric" value="30"></div></div>
    <span class="lb">Etiketler</span><div class="chips" id="teEt">${Object.entries(ETIKET_AD).map(([k, l]) => `<button class="chip" type="button" data-act="teEt" data-v="${k}" aria-pressed="false">${l}</button>`).join("")}</div>
    <div class="field"><label class="lb" for="teMalz">Malzemeler <span class="muted small">(her satıra bir tane, başta miktar)</span></label><textarea id="teMalz" placeholder="2 su bardağı un&#10;1 adet yumurta"></textarea></div>
    <div class="field"><label class="lb" for="teAdim">Hazırlanışı <span class="muted small">(her satıra bir adım)</span></label><textarea id="teAdim"></textarea></div>
    <button class="btn" type="button" data-act="teKaydet">Tarifi kaydet</button><p class="msg" id="teMsg"></p>
  </div>` };
ACT.teEt = (b) => b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
ACT.teKaydet = () => {
  const ad = val("teAd"), malz = val("teMalz").split("\n").map((s) => s.trim()).filter(Boolean), adim = val("teAdim").split("\n").map((s) => s.trim()).filter(Boolean);
  if(!ad || !malz.length || !adim.length) return say("teMsg", "err", "Ad, malzemeler ve hazırlanış gerekli.");
  const et = [...document.querySelectorAll('#teEt [aria-pressed="true"]')].map((b) => b.dataset.v);
  const t = { id: uid("u"), ad, etiket: et.length ? et : ["ana"], porsiyon: Math.max(1, +val("tePors") || 4), sure: Math.max(1, +val("teSure") || 30), malz: malz.map((m) => m + "|D"), adim, hazir: false };
  data.tarifler.push(t); save(); toast("Tarif eklendi."); go("tarif", t.id);
};

/* ---------- 11. ÖRGÜ ---------- */
P.orgu = { t: "Örgü köşesi", parent: "menu", tab: "menu", r: () => {
  const L = data.orgu.projeler;
  return `<button class="card" type="button" data-act="go" data-p="orguHesap" style="text-align:left"><div class="row"><span class="ic" style="color:var(--accent)">${IC.calc}</span><span class="grow"><b>Örgü hesaplayıcı</b><br><span class="small muted">Kaç ilmek atmalıyım, kaç sıra örmeliyim?</span></span><span class="chev">›</span></div></button><div class="card"><h2>Yeni proje</h2><input id="oAd" placeholder="Örn. Gri bere"><div class="grid2"><input id="oIp" placeholder="İp"><input id="oSis" placeholder="Şiş (örn. 4 mm)"></div><input id="oHedef" type="number" inputmode="numeric" placeholder="Hedef sıra (isteğe bağlı)"><button class="btn small" type="button" data-act="oEkle">Projeyi başlat</button></div>
  ${L.length ? `<div class="card"><div class="list">${L.map((p) => `<button class="li" type="button" data-act="go" data-p="orguProje" data-arg="${p.id}" style="background:none;border:0;border-bottom:1px solid var(--line);text-align:left;width:100%"><span class="grow"><span class="t">${esc(p.ad)}</span><span class="s"> · ${p.sira} sıra${p.hedef ? " / " + p.hedef : ""}${p.bitti ? " · bitti" : ""}</span></span><span class="chev">›</span></button>`).join("")}</div></div>` : '<div class="empty">Henüz proje yok. İlk projeni başlat, sıra sayacı seninle birlikte saysın.</div>'}`;
} };
ACT.oEkle = () => { const ad = val("oAd"); if(!ad) return; const p = { id: uid("p"), ad, ip: val("oIp"), sis: val("oSis"), hedef: +val("oHedef") || 0, sira: 0, not: "", bitti: false, baslangic: today() }; data.orgu.projeler.unshift(p); data.orgu.aktif = p.id; save(); go("orguProje", p.id); };
P.orguSayac = { t: "Sıra sayacı", parent: "bugun", tab: "bugun", r: () => { const p = data.orgu.projeler.find((x) => x.id === data.orgu.aktif && !x.bitti) || data.orgu.projeler.find((x) => !x.bitti); if(!p) return `<div class="empty">Devam eden bir örgü projen yok.</div><button class="btn block" type="button" data-act="go" data-p="orgu">Örgü köşesine git</button>`; return orguHtml(p); } };
P.orguProje = { t: (id) => (data.orgu.projeler.find((x) => x.id === id) || {}).ad || "Proje", parent: "orgu", tab: "menu", r: (id) => { const p = data.orgu.projeler.find((x) => x.id === id); return p ? orguHtml(p, true) : ""; } };
function orguHtml(p, detay){
  data.orgu.aktif = p.id;
  return `<div class="card"><div class="counter"><span class="eyebrow">${esc(p.ad)}</span><span class="num">${p.sira}</span>${p.hedef ? `<div class="bar" style="width:100%"><i style="width:${Math.min(100, p.sira / p.hedef * 100)}%"></i></div><span class="muted small">Hedef ${p.hedef} sıra · ${Math.max(0, p.hedef - p.sira)} kaldı</span>` : ""}
    <button class="plus" type="button" data-act="sira" data-id="${p.id}" data-d="1" aria-label="Bir sıra ekle">+</button>
    <div class="grid2" style="width:100%"><button class="btn soft" type="button" data-act="sira" data-id="${p.id}" data-d="-1">−1</button><button class="btn ghost" type="button" data-act="siraSifir" data-id="${p.id}">Sıfırla</button></div></div></div>
  ${detay ? `<div class="card"><p class="small muted">${p.ip ? "İp: " + esc(p.ip) + " · " : ""}${p.sis ? "Şiş: " + esc(p.sis) + " · " : ""}Başlangıç: ${esc(trShort(p.baslangic))}</p>
    <textarea placeholder="Notlar: desen, ilmek sayısı, kaldığın yer…" data-chg="oNot" data-id="${p.id}">${esc(p.not)}</textarea>
    <div class="grid2"><button class="btn ${p.bitti ? "soft" : ""}" type="button" data-act="oBitti" data-id="${p.id}">${p.bitti ? "Devam ettir" : "Bitirdim"}</button><button class="btn danger" type="button" data-act="oSil" data-id="${p.id}">Sil</button></div></div>` : `<button class="btn ghost" type="button" data-act="go" data-p="orguProje" data-arg="${p.id}">Proje ayrıntıları</button>`}`;
}
const proje = (id) => data.orgu.projeler.find((x) => x.id === id);
ACT.sira = (b) => { const p = proje(b.dataset.id); p.sira = Math.max(0, p.sira + +b.dataset.d); save(); rerender(); if(p.hedef && p.sira === p.hedef) celebrate("Hedef sıraya ulaştın!"); };
ACT.siraSifir = (b) => confirmTwice(b, "Emin misin?", () => { proje(b.dataset.id).sira = 0; save(); rerender(); });
ACT.oNot = (el) => { proje(el.dataset.id).not = el.value; save(); toast("Not kaydedildi."); };
ACT.oBitti = (b) => { const p = proje(b.dataset.id); p.bitti = !p.bitti; save(); if(p.bitti) celebrate("Bir proje daha bitti. Ellerine sağlık!"); rerender(); };
ACT.oSil = (b) => confirmTwice(b, "Emin misin?", () => { data.orgu.projeler = data.orgu.projeler.filter((x) => x.id !== b.dataset.id); save(); go("orgu"); });

/* ---------- 12. KİTAP ---------- */
P.kitap = { t: "Kitaplarım", parent: "menu", tab: "menu", r: () => {
  const k = data.kitap, s = k.suanki, yil = String(new Date().getFullYear());
  const buYil = k.biten.filter((b) => b.tarih.startsWith(yil)).length, bugunOk = k.okuma[today()] || 0;
  return `
  ${s ? `<div class="card"><div class="row" style="align-items:flex-start">${s.kapak ? `<img class="cover" src="https://covers.openlibrary.org/b/id/${encodeURIComponent(s.kapak)}-M.jpg" alt="">` : ""}<div class="grow"><span class="eyebrow">Şu an okuyorum</span><h2>${esc(s.ad)}</h2><p class="muted small">${esc(s.yazar || "")}</p></div></div>
    <div class="bar"><i style="width:${s.toplam ? Math.min(100, s.sayfa / s.toplam * 100) : 0}%"></i></div><p class="small muted">${s.sayfa}${s.toplam ? " / " + s.toplam : ""} sayfa · bugün ${bugunOk} sayfa</p>
    <div class="chips">${[5, 10, 20, 30, 50].map((n) => `<button class="chip" type="button" data-act="oku" data-n="${n}">+${n} sayfa</button>`).join("")}</div>
    <button class="btn" type="button" data-act="kitapBitti">Bu kitabı bitirdim</button></div>`
  : `<div class="card"><h2>Yeni kitap</h2><input id="kAd" placeholder="Kitabın adı"><input id="kYazar" placeholder="Yazar (isteğe bağlı)"><input id="kToplam" type="number" inputmode="numeric" placeholder="Sayfa sayısı">
    ${data.ayar.kitapNet !== false ? `<button class="btn soft small" type="button" data-act="kitapAra">${IC.book}Kapak ve sayfa sayısını internetten bul</button>` : ""}<p class="msg" id="kMsg"></p><div id="kSonuc" class="booklist"></div>
    <button class="btn small" type="button" data-act="kitapBasla">Okumaya başla</button></div>`}
  <div class="card"><div class="row between"><h2>${yil} hedefi</h2><div class="stepper"><button type="button" data-act="kHedef" data-d="-1">−</button><b>${k.hedef}</b><button type="button" data-act="kHedef" data-d="1">+</button></div></div>
    <div class="bar"><i style="width:${Math.min(100, buYil / Math.max(1, k.hedef) * 100)}%"></i></div><p class="small muted">${buYil} / ${k.hedef} kitap</p>
    ${k.biten.length ? `<div class="list">${k.biten.slice().reverse().slice(0, 12).map((b) => `<div class="li"><span class="grow"><span class="t">${esc(b.ad)}</span><span class="s"> · ${esc(b.yazar || "")} · ${esc(trShort(b.tarih))}</span></span></div>`).join("")}</div>` : ""}</div>
  <div class="card"><h2>Alıntı defteri</h2><textarea id="alintiYeni" placeholder="Beğendiğin cümle"></textarea><button class="btn soft small" type="button" data-act="alintiEkle">Kaydet</button>
    ${k.alintilar.slice().reverse().map((a, i) => `<div class="li"><div class="grow"><p style="font-family:var(--serif);font-style:italic">“${esc(a.metin)}”</p><span class="s">${esc(a.kitap || "")} · ${esc(trShort(a.tarih))}</span></div><button class="x" type="button" data-act="alintiSil" data-i="${k.alintilar.length - 1 - i}" aria-label="Sil">✕</button></div>`).join("")}</div>`;
} };
ACT.kitapBasla = () => { const ad = val("kAd"); if(!ad) return; const kp = $("kSonuc") ? $("kSonuc").dataset.kapak : ""; data.kitap.suanki = { ad, yazar: val("kYazar"), toplam: +val("kToplam") || 0, sayfa: 0, baslangic: today(), kapak: /^\d+$/.test(kp || "") ? kp : "" }; save(); rerender(); };
ACT.oku = (b) => { const n = +b.dataset.n, s = data.kitap.suanki; s.sayfa += n; if(s.toplam) s.sayfa = Math.min(s.sayfa, s.toplam); data.kitap.okuma[today()] = (data.kitap.okuma[today()] || 0) + n; const g = gun(), id = hashStr(`Kitap: ${data.rutin.kitapHedef} sayfa`); if(data.kitap.okuma[today()] >= data.rutin.kitapHedef) g.tik[id] = true; save(); rerender(); };
ACT.kitapBitti = () => { const s = data.kitap.suanki; data.kitap.biten.push({ ad: s.ad, yazar: s.yazar, tarih: today() }); data.kitap.suanki = null; save(); celebrate("Bir kitap daha bitti!"); rerender(); };
ACT.kHedef = (b) => { data.kitap.hedef = Math.max(1, data.kitap.hedef + +b.dataset.d); save(); rerender(); };
ACT.alintiEkle = () => { const m = val("alintiYeni"); if(!m) return; data.kitap.alintilar.push({ metin: m, kitap: data.kitap.suanki ? data.kitap.suanki.ad : "", tarih: today() }); save(); rerender(); };
ACT.alintiSil = (b) => { data.kitap.alintilar.splice(+b.dataset.i, 1); save(); rerender(); };

/* ---------- 12b. FİLMLER ---------- */
const FILM_TUR = { dr: "Dram", ko: "Komedi", ge: "Gerilim", su: "Suç", bk: "Bilim kurgu", fa: "Fantastik", an: "Animasyon", be: "Belgesel", ro: "Romantik", sa: "Savaş", ta: "Tarih", ma: "Macera", ai: "Aile", kr: "Korku", mu: "Müzik", we: "Western", bi: "Biyografi", gi: "Gizem", ak: "Aksiyon", sp: "Spor" };
const FILM_RUH = { h: ["Hafif bir şey", "Gülümsetsin, yormasın"], d: ["Düşündürsün", "Üzerine konuşulacak"], g: ["Heyecan", "Ekrana kilitlesin"], a: ["Ağlatsın", "Duygusal, dokunaklı"], s: ["Sıcacık", "Battaniye altında, ikimiz"] };
const FILM_RENK = { dr: ["#c9a27e", "#8a5a3c"], ko: ["#f2c14e", "#d4861a"], ge: ["#7d8bb0", "#3b4670"], su: ["#8d8d96", "#33343c"], bk: ["#7fb0f0", "#2f6cc9"], fa: ["#b79cf3", "#6f52c9"], an: ["#7fd08f", "#2f9a52"], be: ["#9ccd5a", "#4f8a22"], ro: ["#f39ab8", "#c2476f"], sa: ["#a8a07a", "#5e5a3a"], ta: ["#e2b073", "#a8682a"], ma: ["#f6a25a", "#d4552a"], ai: ["#8fd6d0", "#2a9a9a"], kr: ["#9a6b7a", "#3e1f2a"], mu: ["#f07b6e", "#bf3a33"], we: ["#e8c47a", "#b5852f"], bi: ["#c9a27e", "#8a5a3c"], gi: ["#8c86c9", "#433d82"], ak: ["#f07b6e", "#bf3a33"], sp: ["#9ccd5a", "#4f8a22"] };
const FILM_BOLGE = {
  "Türkiye": ["Türkiye"],
  "Kuzey Amerika": ["ABD", "Kanada"],
  "Avrupa": ["İngiltere", "İrlanda", "Fransa", "İtalya", "Almanya", "Batı Almanya", "Doğu Almanya", "Lüksemburg", "İspanya", "Portekiz", "İsveç", "Danimarka", "Norveç", "Finlandiya", "İzlanda", "Hollanda", "Belçika", "İsviçre", "Avusturya", "Polonya", "Çekya", "Çekoslovakya", "Macaristan", "Romanya", "Bulgaristan", "Yunanistan", "Rusya", "SSCB", "Ukrayna", "Gürcistan", "Sırbistan", "Yugoslavya", "Hırvatistan", "Bosna-Hersek", "Makedonya", "Estonya", "Litvanya", "Letonya", "Arnavutluk", "Slovakya", "Slovenya"],
  "Doğu Asya": ["Japonya", "Güney Kore", "Çin", "Hong Kong", "Tayvan", "Moğolistan"],
  "Güney ve Güneydoğu Asya": ["Hindistan", "Pakistan", "Bangladeş", "Sri Lanka", "Tayland", "Vietnam", "Filipinler", "Endonezya", "Malezya", "Kamboçya", "Nepal", "Bhutan", "Singapur"],
  "Orta Doğu ve Kafkasya": ["İran", "İsrail", "Lübnan", "Filistin", "Ürdün", "Suudi Arabistan", "Irak", "Suriye", "Afganistan", "Azerbaycan", "Ermenistan", "Kazakistan", "Kırgızistan", "Özbekistan"],
  "Latin Amerika": ["Meksika", "Brezilya", "Arjantin", "Şili", "Kolombiya", "Peru", "Küba", "Uruguay", "Venezuela", "Bolivya", "Guatemala", "Paraguay"],
  "Afrika ve Okyanusya": ["Mısır", "Fas", "Tunus", "Cezayir", "Nijerya", "Senegal", "Güney Afrika", "Mali", "Moritanya", "Etiyopya", "Kenya", "Çad", "Burkina Faso", "Avustralya", "Yeni Zelanda"]
};
const ULKE_BOLGE = {}; Object.entries(FILM_BOLGE).forEach(([b, L]) => L.forEach((u) => { ULKE_BOLGE[u] = b; }));
const filmBolgeleri = (f) => [...new Set((f.ulke || "").split(/,\s*/).map((u) => ULKE_BOLGE[u]).filter(Boolean))];
const trKucuk = (s) => String(s || "").toLocaleLowerCase("tr");
const FILMLER = (typeof FILMLER_HAM !== "undefined" ? FILMLER_HAM : []).map((r) => ({ id: "f" + hashStr((r[1] || r[0]) + "|" + r[2]).slice(1), ad: r[0], orj: r[1] || "", yil: r[2], ulke: r[3], yon: r[4], oyn: r[5], tur: r[6].split(" "), ruh: r[7], puan: r[8], konu: r[9] }));
FILMLER.forEach((f) => { f.ara = trKucuk([f.ad, f.orj, f.yon, f.oyn, f.ulke, f.yil].join(" ")); });
const filmVeri = () => { if(!data.film) data.film = { liste: {}, kendi: [] }; return data.film; };
const tumFilmler = () => FILMLER.concat(filmVeri().kendi);
const filmBul = (id) => tumFilmler().find((f) => f.id === id);
const filmDurum = (id) => filmVeri().liste[id];
const filmRenk = (f) => { const r = FILM_RENK[(f.tur || [])[0]] || FILM_RENK.dr; return `--y1:${r[0]};--y2:${r[1]}`; };
const filmPuanYaz = (p) => p ? `IMDb ≈ ${Number(p).toFixed(1).replace(".", ",")}` : "";
const filmTurYaz = (f, n) => (f.tur || []).map((t) => FILM_TUR[t]).filter(Boolean).slice(0, n || 3).join(", ");
const filmHarf = (ad) => { const s = String(ad || "?").replace(/^(the|a|an|le|la|les|il|el|der|die|das)\s+/i, ""); return s.charAt(0).toLocaleUpperCase("tr"); };

let filmSek = "kesfet", filmAra = "", filmTurSec = "", filmBolgeSec = "", filmSira = "puan", filmLimit = 30, filmRuh = "", filmOneriGecmis = [];
const fRow = (f) => {
  const k = filmDurum(f.id), alt = [f.yil, f.ulke].filter(Boolean).join(" · ");
  const isaret = k ? (k.d === "izlendi" ? (k.puan ? `<i class="fdurum">${"★".repeat(k.puan)}</i>` : `<i class="fdurum">✓</i>`) : `<i class="fdurum">♡</i>`) : "";
  return `<button class="frow" type="button" data-act="go" data-p="filmDetay" data-arg="${f.id}"><span class="fpos" style="${filmRenk(f)}"><b>${esc(filmHarf(f.ad))}</b></span><span class="grow"><b class="n">${esc(f.ad)}</b><span class="m">${esc(alt)}${f.yon ? " · " + esc(f.yon) : ""}</span><span class="m">${esc(filmTurYaz(f))}${f.puan ? " · " + filmPuanYaz(f.puan) : ""}</span></span>${isaret}</button>`;
};
function filmFiltre(){
  let L = FILMLER;
  if(filmTurSec) L = L.filter((f) => f.tur.includes(filmTurSec));
  if(filmBolgeSec) L = L.filter((f) => filmBolgeleri(f).includes(filmBolgeSec));
  if(filmAra){ const q = trKucuk(filmAra).split(/\s+/).filter(Boolean); L = L.filter((f) => q.every((w) => f.ara.includes(w))); }
  L = L.slice();
  if(filmSira === "puan") L.sort((a, b) => b.puan - a.puan || b.yil - a.yil);
  else if(filmSira === "yeni") L.sort((a, b) => b.yil - a.yil || b.puan - a.puan);
  else if(filmSira === "eski") L.sort((a, b) => a.yil - b.yil || b.puan - a.puan);
  return L;
}
P.film = { t: "Filmlerim", parent: "menu", tab: "menu", r: () => {
  const L = filmVeri().liste, hepsi = tumFilmler();
  const istek = hepsi.filter((f) => L[f.id] && L[f.id].d === "istek").sort((a, b) => (L[b.id].t || "").localeCompare(L[a.id].t || ""));
  const izl = hepsi.filter((f) => L[f.id] && L[f.id].d === "izlendi").sort((a, b) => (L[b.id].t || "").localeCompare(L[a.id].t || ""));
  const seg = `<div class="seg">${[["kesfet", "Keşfet"], ["istek", `İzleyeceğim${istek.length ? ` (${istek.length})` : ""}`], ["izlendi", `İzlediklerim${izl.length ? ` (${izl.length})` : ""}`]].map(([v, l]) => `<button type="button" data-act="filmSek" data-v="${v}" aria-pressed="${filmSek === v}">${l}</button>`).join("")}</div>`;
  const oner = `<button class="btn block" type="button" data-act="filmOner">${IC.dice}Bu akşam ne izlesem?</button>`;
  const ekle = `<div class="card"><h2>Listede olmayan bir film</h2><input id="fkAd" placeholder="Filmin adı"><div class="grid2"><input id="fkYil" type="number" inputmode="numeric" placeholder="Yılı (isteğe bağlı)"><select id="fkDurum"><option value="istek">İzleyeceğim</option><option value="izlendi">İzledim</option></select></div><input id="fkYon" placeholder="Yönetmen ya da oyuncu (isteğe bağlı)"><button class="btn soft" type="button" data-act="filmKendiEkle">${IC.plus}Ekle</button></div>`;
  if(filmSek === "istek") return `${seg}${oner}
    ${istek.length ? `<div class="flist">${istek.map(fRow).join("")}</div>` : '<div class="empty">Henüz listen boş. Keşfet\'te beğendiğin bir filmi açıp "İzleyeceğim"e dokun.</div>'}${ekle}`;
  if(filmSek === "izlendi"){
    const yil = String(new Date().getFullYear()), buYil = izl.filter((f) => (L[f.id].t || "").startsWith(yil)).length;
    const puanli = izl.filter((f) => L[f.id].puan), ort = puanli.length ? (puanli.reduce((a, f) => a + L[f.id].puan, 0) / puanli.length).toFixed(1).replace(".", ",") : "–";
    return `${seg}
    <div class="grid3"><div class="card stat"><b>${izl.length}</b><span>film izlendi</span></div><div class="card stat"><b>${buYil}</b><span>bu yıl</span></div><div class="card stat"><b>${ort}</b><span>ortalama puanın</span></div></div>
    ${izl.length ? `<div class="flist">${izl.map(fRow).join("")}</div>` : '<div class="empty">İzlediğin filmler burada birikecek. Bir filmi açıp "İzledim"e dokun, istersen puan ve not ekle.</div>'}${ekle}`;
  }
  const list = filmFiltre();
  return `${seg}${oner}
  <input id="filmAra" type="search" placeholder="Film, yönetmen ya da oyuncu ara" value="${esc(filmAra)}" data-inp="filmAraInp">
  <div class="scroller"><button class="chip" type="button" data-act="filmTurSec" data-v="" aria-pressed="${!filmTurSec}">Tüm türler</button>${Object.entries(FILM_TUR).map(([k, l]) => `<button class="chip" type="button" data-act="filmTurSec" data-v="${k}" aria-pressed="${filmTurSec === k}">${l}</button>`).join("")}</div>
  <div class="scroller"><button class="chip" type="button" data-act="filmBolgeSec" data-v="" aria-pressed="${!filmBolgeSec}">Tüm dünya</button>${Object.keys(FILM_BOLGE).map((b) => `<button class="chip" type="button" data-act="filmBolgeSec" data-v="${esc(b)}" aria-pressed="${filmBolgeSec === b}">${esc(b)}</button>`).join("")}</div>
  <div class="row between"><span class="muted small">${list.length} film</span><span class="fsira">${[["puan", "Puan"], ["yeni", "Yeni"], ["eski", "Eski"]].map(([v, l]) => `<button type="button" data-act="filmSira" data-v="${v}" aria-pressed="${filmSira === v}">${l}</button>`).join("")}</span></div>
  <div class="flist">${list.slice(0, filmLimit).map(fRow).join("") || '<div class="empty">Bu filtrede film yok.</div>'}</div>
  ${list.length > filmLimit ? `<button class="btn soft block" type="button" data-act="filmDaha">${Math.min(30, list.length - filmLimit)} film daha göster</button>` : ""}
  <p class="tiny muted" style="text-align:center">IMDb puanları yaklaşıktır ve zamanla değişebilir.</p>`;
} };
function filmBenzer(f, n){
  const bol = filmBolgeleri(f);
  return FILMLER.filter((x) => x.id !== f.id).map((x) => {
    let s = x.tur.filter((t) => f.tur.includes(t)).length * 2 + [...(x.ruh || "")].filter((c) => (f.ruh || "").includes(c)).length;
    if(x.yon && x.yon === f.yon) s += 3; if(filmBolgeleri(x).some((b) => bol.includes(b))) s += 1; if(Math.abs((x.yil || 0) - (f.yil || 0)) < 12) s += .5;
    return [s + x.puan / 10, x];
  }).sort((a, b) => b[0] - a[0]).slice(0, n || 6).map((p) => p[1]);
}
P.filmDetay = { t: "Film", parent: "film", tab: "menu", r: (id) => {
  const f = filmBul(id); if(!f) return '<div class="empty">Film bulunamadı.</div>';
  const k = filmDurum(id), meta = [f.yil, f.ulke, filmPuanYaz(f.puan)].filter(Boolean);
  const durum = k && k.d === "izlendi"
    ? `<div class="card"><div class="row between"><h2>İzledin</h2><span class="muted small">${k.t ? esc(trShort(k.t)) : ""}</span></div>
        <div class="fstars">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-act="filmPuan" data-id="${id}" data-n="${n}" aria-pressed="${(k.puan || 0) >= n}" aria-label="${n} yıldız">★</button>`).join("")}</div>
        <textarea id="filmNot" rows="3" placeholder="Kiminle izledin, ne hissettin?" data-chg="filmNotKaydet" data-id="${id}">${esc(k.not || "")}</textarea>
        <button class="btn ghost small" type="button" data-act="filmKaldir" data-id="${id}">Listeden çıkar</button></div>`
    : `<div class="grid2"><button class="btn ${k ? "" : "soft"}" type="button" data-act="filmIstek" data-id="${id}">${k ? "♥ Listende" : "♡ İzleyeceğim"}</button><button class="btn" type="button" data-act="filmIzledim" data-id="${id}">${IC.check}İzledim</button></div>`;
  const benzer = f.kendi ? [] : filmBenzer(f, 6);
  return `<div class="fhero" style="${filmRenk(f)}"><span class="eyebrow">${esc(filmTurYaz(f, 4) || "Film")}</span><h1>${esc(f.ad)}</h1>${f.orj && f.orj !== f.ad ? `<p class="orj">${esc(f.orj)}</p>` : ""}<div class="fmeta">${meta.map((m) => `<span>${esc(m)}</span>`).join("")}</div></div>
  ${durum}
  <div class="card">${f.konu ? `<p class="fkonu">${esc(f.konu)}</p>` : ""}
    ${f.yon ? `<p class="small"><b>Yönetmen:</b> ${esc(f.yon)}</p>` : ""}${f.oyn ? `<p class="small"><b>Oyuncular:</b> ${esc(f.oyn)}</p>` : ""}
    ${f.ruh ? `<div class="chips">${[...f.ruh].map((c) => FILM_RUH[c] ? `<span class="chip">${FILM_RUH[c][0]}</span>` : "").join("")}</div>` : ""}
    ${f.kendi ? `<button class="btn ghost small" type="button" data-act="filmKendiSil" data-id="${id}">Bu filmi sil</button>` : ""}</div>
  ${benzer.length ? `<div class="card"><h2>Bunu sevdiysen</h2><div class="flist">${benzer.map(fRow).join("")}</div></div>` : ""}`;
} };
ACT.filmSek = (b) => { filmSek = b.dataset.v; rerender(); };
ACT.filmTurSec = (b) => { filmTurSec = b.dataset.v; filmLimit = 30; rerender(); };
ACT.filmBolgeSec = (b) => { filmBolgeSec = b.dataset.v; filmLimit = 30; rerender(); };
ACT.filmSira = (b) => { filmSira = b.dataset.v; filmLimit = 30; rerender(); };
ACT.filmDaha = () => { filmLimit += 30; rerender(); };
ACT.filmAraInp = (el) => { filmAra = el.value; filmLimit = 30; const pos = el.selectionStart; rerender(); const n = $("filmAra"); if(n){ n.focus(); n.setSelectionRange(pos, pos); } };
ACT.filmIstek = (b) => { const L = filmVeri().liste, id = b.dataset.id; if(L[id]) delete L[id]; else { L[id] = { d: "istek", t: today() }; toast("İzleyeceklerine eklendi."); } save(); if(cur.name === "filmDetay") rerender(); else filmOneriCiz(filmBul(id)); };
ACT.filmIzledim = (b) => { const L = filmVeri().liste, id = b.dataset.id; L[id] = { d: "izlendi", t: today(), puan: 0, not: "" }; save(); $("overlay").innerHTML = ""; if(cur.name !== "filmDetay" || cur.arg !== id) go("filmDetay", id); else rerender(); toast("Nasıldı? Puan verebilirsin."); };
ACT.filmPuan = (b) => { const k = filmDurum(b.dataset.id); if(!k) return; const n = +b.dataset.n; k.puan = k.puan === n ? 0 : n; save(); rerender(); };
ACT.filmNotKaydet = (el) => { const k = filmDurum(el.dataset.id); if(!k) return; k.not = el.value.trim(); save(); toast("Not kaydedildi."); };
ACT.filmKaldir = (b) => { delete filmVeri().liste[b.dataset.id]; save(); rerender(); };
ACT.filmKendiEkle = () => {
  const ad = val("fkAd"); if(!ad) return toast("Filmin adını yaz.");
  const id = uid("fk"), F = filmVeri();
  F.kendi.push({ id, ad, orj: "", yil: +val("fkYil") || 0, ulke: "", yon: val("fkYon"), oyn: "", tur: [], ruh: "", puan: 0, konu: "", kendi: true });
  F.liste[id] = { d: $("fkDurum").value, t: today(), puan: 0, not: "" }; save(); toast("Film eklendi."); rerender();
};
ACT.filmKendiSil = (b) => { const F = filmVeri(), id = b.dataset.id; F.kendi = F.kendi.filter((f) => f.id !== id); delete F.liste[id]; save(); go("film"); };
function filmOnerSec(){
  const L = filmVeri().liste, sev = {};
  Object.entries(L).forEach(([id, k]) => { if(k.d === "izlendi" && k.puan >= 4){ const f = filmBul(id); if(f) f.tur.forEach((t) => { sev[t] = (sev[t] || 0) + 1; }); } });
  let havuz = FILMLER.filter((f) => !(L[f.id] && L[f.id].d === "izlendi") && (!filmRuh || (f.ruh || "").includes(filmRuh)));
  const taze = havuz.filter((f) => !filmOneriGecmis.includes(f.id));
  if(taze.length) havuz = taze; else filmOneriGecmis = [];
  if(!havuz.length) return null;
  const w = havuz.map((f) => 1 + (L[f.id] ? 3 : 0) + f.tur.reduce((a, t) => a + Math.min(2, (sev[t] || 0) * .4), 0) + Math.max(0, f.puan - 7.5));
  let r = Math.random() * w.reduce((a, b) => a + b, 0), i = 0; while(r > w[i] && i < w.length - 1){ r -= w[i]; i++; }
  const sec = havuz[i]; filmOneriGecmis.push(sec.id); if(filmOneriGecmis.length > 200) filmOneriGecmis.shift();
  return sec;
}
function filmOneriCiz(f){
  if(!f){ toast("Bu seçimde önerecek film kalmadı."); return; }
  const k = filmDurum(f.id), meta = [f.yil, f.ulke, filmPuanYaz(f.puan)].filter(Boolean);
  $("overlay").innerHTML = `<div class="sheetwrap" data-act="sheetKapat"><div class="sheet oneri">
    <div class="row between"><span class="eyebrow">Bu akşam için</span><button class="btn ghost small" type="button" data-act="sheetKapat2">Kapat</button></div>
    <div class="scroller"><button class="chip" type="button" data-act="filmOner" data-v="" aria-pressed="${!filmRuh}">Fark etmez</button>${Object.entries(FILM_RUH).map(([c, [l]]) => `<button class="chip" type="button" data-act="filmOner" data-v="${c}" aria-pressed="${filmRuh === c}">${l}</button>`).join("")}</div>
    <div class="fhero kucuk" style="${filmRenk(f)}"><span class="eyebrow">${esc(filmTurYaz(f))}</span><h1>${esc(f.ad)}</h1>${f.orj && f.orj !== f.ad ? `<p class="orj">${esc(f.orj)}</p>` : ""}<div class="fmeta">${meta.map((m) => `<span>${esc(m)}</span>`).join("")}</div></div>
    ${f.konu ? `<p class="small">${esc(f.konu)}</p>` : ""}${f.yon ? `<p class="small muted">${esc(f.yon)}${f.oyn ? " · " + esc(f.oyn) : ""}</p>` : ""}
    <div class="grid2"><button class="btn soft" type="button" data-act="filmOner">${IC.dice}Başka öner</button><button class="btn" type="button" data-act="filmOneriAc" data-id="${f.id}">Filme bak</button></div>
    <button class="btn ghost small" type="button" data-act="filmIstek" data-id="${f.id}">${k ? "♥ Listende" : "♡ Sonra izlemek için kaydet"}</button>
  </div></div>`;
}
ACT.filmOner = (b) => { if(b && b.dataset && b.dataset.v !== undefined) filmRuh = b.dataset.v; filmOneriCiz(filmOnerSec()); };
ACT.filmOneriAc = (b) => { $("overlay").innerHTML = ""; go("filmDetay", b.dataset.id); };

/* ---------- 13. ŞÜKÜR, BİRLİKTE, NOTLAR ---------- */
function sukurGunleri(){ return Object.keys(data.gunluk).filter((d) => data.gunluk[d].sukur && data.gunluk[d].sukur.some(Boolean)).sort(); }
function sukurSeri(){ const set = new Set(sukurGunleri()); let d = set.has(today()) ? today() : addDays(today(), -1), n = 0; while(set.has(d)){ n++; d = addDays(d, -1); } return n; }
function eskiSukur(){ // geçmişten rastgele ama gün boyu sabit bir güzellik
  const g = sukurGunleri().filter((d) => d < today()); if(!g.length) return null;
  const d = g[yilGunu(today()) % g.length], m = data.gunluk[d].sukur.filter(Boolean);
  return { d, t: m[yilGunu(today()) % m.length] };
}
P.sukur = { t: "Şükür defteri", parent: "bugun", tab: "bugun", r: () => {
  const g = gun(), base = yilGunu(today()) * 3, seri = sukurSeri(), tum = sukurGunleri(), eski = eskiSukur();
  const ay = today().slice(0, 7), buAy = tum.filter((d) => d.startsWith(ay)).reduce((a, d) => a + data.gunluk[d].sukur.filter(Boolean).length, 0);
  const gecmis = tum.filter((d) => d !== today()).reverse().slice(0, 30);
  return `<div class="card tint"><h2>Bu defter ne işe yarar?</h2>
    <p class="small">Her gün üç güzel şeyi yazmak, gözünü günün iyi taraflarına alıştırır. Zamanla burası küçük mutlulukların arşivine dönüşür. Yorgun ya da zor bir günde uygulama sana buradan eski bir güzelliği hatırlatır.</p>
    <p class="tiny muted">Şükür notu tutmanın ruh haline iyi geldiğini gösteren psikoloji araştırmaları var. Bu defter bir tedavi değil, sadece küçük, iyi bir alışkanlık.</p></div>
  <div class="grid3"><div class="card stat"><b>${seri}</b><span>gün üst üste</span></div><div class="card stat"><b>${buAy}</b><span>bu ay</span></div><div class="card stat"><b>${tum.length}</b><span>toplam gün</span></div></div>
  <div class="card"><h2>Bugün şükrettiğim üç şey</h2>${[0, 1, 2].map((i) => `<input id="sk${i}" value="${esc(g.sukur[i])}" placeholder="${esc(SUKUR_SORULARI[(base + i) % SUKUR_SORULARI.length])}" data-chg="sukurKaydet" data-i="${i}" autocapitalize="sentences">`).join("")}<p class="hint">Silik yazılar sadece ipucu, her gün değişir. Yazdıkça kendiliğinden kaydedilir.</p></div>
  ${eski ? `<div class="notecard" style="cursor:default"><span class="body"><span class="k">Geçmişten bir güzellik · ${esc(trShort(eski.d))}</span><span class="q">${esc(eski.t)}</span></span>${illusSvg("yaprak")}</div>` : ""}
  ${gecmis.length ? `<p class="eyebrow">Önceki günler</p>` : ""}
  ${gecmis.map((d) => `<div class="card flat"><span class="eyebrow">${esc(trLong(d))}</span>${data.gunluk[d].sukur.filter(Boolean).map((x) => `<p class="small">• ${esc(x)}</p>`).join("")}</div>`).join("")}`;
} };
ACT.sukurKaydet = (el) => { const g = gun(); g.sukur[+el.dataset.i] = el.value.trim(); save(); if(g.sukur.every(Boolean)) toast("Bugünün şükür defteri tamam."); };
P.birlikte = { t: "Birlikte yapılacaklar", parent: "bugun", tab: "bugun", r: () => `
  <div class="card"><p class="muted small">Gitmek istediğiniz yerler, denemek istediğiniz tarifler, hafta sonu fikirleri. Ortak boş günleriniz Takvim'de görünür.</p><div class="row"><input id="bYeni" placeholder="Örn. Sahilde gün batımı yürüyüşü"><button class="btn small" type="button" data-act="bEkle">Ekle</button></div></div>
  <div class="card">${data.birlikte.length ? `<div class="list">${data.birlikte.map((x) => `<div class="li ${x.yapildi ? "done" : ""}"><button class="check" type="button" role="checkbox" aria-checked="${x.yapildi}" data-act="bTik" data-id="${x.id}">${IC.check}</button><span class="grow t">${esc(x.metin)}</span><button class="x" type="button" data-act="bSil" data-id="${x.id}" aria-label="Sil">✕</button></div>`).join("")}</div>` : '<div class="empty">Liste boş. İlk fikri sen ekle.</div>'}</div>` };
ACT.bEkle = () => { const v = val("bYeni"); if(!v) return; data.birlikte.unshift({ id: uid("b"), metin: v, yapildi: false }); save(); rerender(); };
ACT.bTik = (b) => { const x = data.birlikte.find((y) => y.id === b.dataset.id); x.yapildi = !x.yapildi; save(); rerender(); if(x.yapildi) celebrate("Birlikte bir güzellik daha!"); };
ACT.bSil = (b) => { data.birlikte = data.birlikte.filter((y) => y.id !== b.dataset.id); save(); rerender(); };
let notFiltre = "tum";
P.notlar = { t: "Süleyman'ın notları", parent: "menu", tab: "menu", r: () => {
  if(!data.kisisel) return `<div class="card"><h2>Notları aç</h2><p class="muted small">Süleyman'ın sana söylediği anahtar kelimeyi gir.</p><input id="kwYeni" type="password" autocomplete="off"><button class="btn" type="button" data-act="kwGir">Aç</button><p class="msg" id="kwMsg"></p></div>`;
  const g = data.notDurum.gecmis, fav = data.notDurum.fav;
  const days = Object.keys(g).sort().reverse().filter((d) => notFiltre === "tum" || fav.includes(d));
  return `<div class="seg"><button type="button" data-act="notF" data-v="tum" aria-pressed="${notFiltre === "tum"}">Tüm notlar</button><button type="button" data-act="notF" data-v="fav" aria-pressed="${notFiltre === "fav"}">♥ Favoriler</button></div>
  ${days.map((d) => `<div class="card"><div class="row between"><span class="eyebrow">${esc(trLong(d))}</span><button class="heart" style="width:36px;height:36px" type="button" data-act="favNote" data-d="${d}" aria-pressed="${fav.includes(d)}" aria-label="Favori">${IC.heart}</button></div><p style="font-family:var(--serif);font-size:1.08rem;line-height:1.5">${esc(g[d].t)}</p></div>`).join("") || '<div class="empty">Henüz favori not yok.</div>'}`;
} };
ACT.notF = (b) => { notFiltre = b.dataset.v; rerender(); };
ACT.kwGir = async () => { say("kwMsg", "", "Açılıyor…"); const r = await loadPaket($("kwYeni").value); if(!r.ok) return say("kwMsg", "err", r.msg); await save(); showNoteScreen(); };

/* ---------- 14. DAHA (MENÜ) VE AYARLAR ---------- */
const menuBtn = (p, ic, b, s) => `<button type="button" data-act="go" data-p="${p}"><span class="ic">${ic}</span><span class="tx"><b>${b}</b><small>${s}</small></span><span class="chev">›</span></button>`;
P.menu = { t: "Daha", r: () => `
  <p class="eyebrow">Benim köşem</p>
  <div class="menu">${menuBtn("notlar", IC.letter, "Süleyman'ın notları", "Önceki notlar ve favoriler")}${menuBtn("orgu", IC.yarn, "Örgü köşesi", "Projeler ve sıra sayacı")}${menuBtn("kitap", IC.book, "Kitaplarım", "Okuma, hedef, alıntılar")}${menuBtn("film", IC.film, "Filmlerim", `${FILMLER.length} film önerisi, izleyeceklerim, izlediklerim`)}${menuBtn("sukur", IC.pen, "Şükür defteri", "Her gün üç güzel şey")}${menuBtn("birlikte", IC.people, "Birlikte yapılacaklar", "İkiniz için fikirler")}${menuBtn("egzersiz", IC.run, "Ev egzersizleri", "Nöbet ertesi esneme, hareket, uyku öncesi")}${menuBtn("yil", IC.star, "Bizim yılımız", "Bir yılın özeti")}</div>
  <p class="eyebrow">Planlama</p>
  <div class="menu">${menuBtn("rutin", IC.list, "Rutinim", "Görevler, spor, su, kitap hedefi")}${menuBtn("hazirlik", IC.bag2, "Nöbet hazırlığı", "Nöbetten önceki gün listesi")}${menuBtn("ozet", IC.calendar, "Ayın özeti", "Ruh hali, su, spor, okuma")}${menuBtn("takvimAktar", IC.calendar, "Takvime aktar", "Mesai hatırlatmaları iPhone Takvim'de")}</div>
  <p class="eyebrow">Ayarlar</p>
  <div class="menu">${menuBtn("album", IC.image, "Fotoğraf albümü", `${(data.album || []).length}/100 fotoğraf`)}${menuBtn("gorunum", IC.palette, "Görünüm", "Tema, yazı boyutu, fotoğraf")}${menuBtn("guvenlik", IC.shield, "Gizlilik ve güvenlik", "PIN, otomatik kilit, internet")}${menuBtn("yedek", IC.download, "Yedek", data.lastBackup ? "Son yedek: " + trShort(data.lastBackup.slice(0, 10)) : "Henüz yedek alınmadı")}${menuBtn("ipuclari", IC.phone, "iPhone ipuçları", "Instagram hatırlatması, ekran süresi")}${menuBtn("kvkk", IC.info, "KVKK ve hakkında", "Verilerin nasıl korunuyor")}</div>
  <p class="tiny muted" style="text-align:center">Günlüğüm · sürüm 1.0</p>` };

P.ozet = { t: "Ayın özeti", parent: "menu", tab: "menu", r: () => {
  const ay = today().slice(0, 7), gunler = Object.keys(data.gunluk).filter((d) => d.startsWith(ay));
  const ruh = {}; let su = 0, suGun = 0, plan = 0, planTam = 0;
  gunler.forEach((d) => { const g = data.gunluk[d]; if(g.ruh) ruh[g.ruh] = (ruh[g.ruh] || 0) + 1; if(g.su){ su += g.su; suGun++; } const ts = gorevler(d); if(ts.length){ plan++; if(ts.every((x) => g.tik[x.id])) planTam++; } });
  const nobet = Object.keys(data.takvim).filter((d) => d.startsWith(ay) && VARDIYA[data.takvim[d]] && VARDIYA[data.takvim[d]].tip === "n").length;
  const okuma = Object.keys(data.kitap.okuma).filter((d) => d.startsWith(ay)).reduce((a, d) => a + data.kitap.okuma[d], 0);
  return `<div class="grid2">
    <div class="card"><span class="eyebrow">Nöbet</span><h1>${nobet}</h1></div>
    <div class="card"><span class="eyebrow">Okunan sayfa</span><h1>${okuma}</h1></div>
    <div class="card"><span class="eyebrow">Ortalama su</span><h1>${suGun ? (su / suGun).toFixed(1) : "–"}</h1></div>
    <div class="card"><span class="eyebrow">Tam biten gün</span><h1>${planTam}</h1></div></div>
  <div class="card"><h2>Ruh hali</h2>${RUH_HALLERI.map(([k, ad]) => { const n = ruh[k] || 0, mx = Math.max(1, ...Object.values(ruh)); return `<div class="row"><span style="width:5.5rem" class="small">${ad}</span><div class="bar" style="flex:1"><i style="width:${n / mx * 100}%"></i></div><span class="small muted" style="width:2ch;text-align:right">${n}</span></div>`; }).join("")}</div>
  <p class="hint">${AYLAR[new Date().getMonth()]} ayının verileri. Her şey sadece bu telefonda.</p>`;
} };

P.gorunum = { t: "Görünüm", parent: "menu", tab: "menu", r: () => `
  <div class="card"><h2>Adın</h2><input id="pAd" value="${esc(data.profil.ad)}" data-chg="pAd"></div>
  <div class="card"><h2>Tema</h2>${themePickHtml()}
    <span class="lb">Görünüm</span><div class="seg">${[["auto", "Gece koyu"], ["light", "Hep açık"], ["dark", "Hep koyu"]].map(([k, l]) => `<button type="button" data-act="setMod" data-v="${k}" aria-pressed="${tema.mod === k}" ${tema.tema === "gece" ? "disabled" : ""}>${l}</button>`).join("")}</div>
    ${tema.tema === "gece" ? '<p class="hint">Gece Nöbeti teması her zaman koyudur.</p>' : '<p class="hint">"Gece koyu" seçiliyken uygulama gündüz aydınlık, 22:00 ile 07:00 arası koyu olur.</p>'}
    <span class="lb">Yazı tipi</span><button class="secsatir" type="button" data-act="go" data-p="yazi"><span class="aa">Aa</span><span class="grow"><b>Yazı tiplerini seç</b><br><span class="muted small">${esc(tema.yaziNot || "Palatino")} · ${esc(tema.yaziGenel || "San Francisco")}</span></span><span class="chev">›</span></button>
    <span class="lb">Yazı boyutu</span><div class="seg">${[[16, "Normal"], [18, "Büyük"], [20, "Çok büyük"]].map(([k, l]) => `<button type="button" data-act="setBoyut" data-v="${k}" aria-pressed="${+tema.boyut === k}">${l}</button>`).join("")}</div></div>
  <div class="card"><h2>Ana ekran fotoğrafı</h2>${photoUrl ? fotoHtml() : '<p class="muted small">İkinizin bir fotoğrafı ya da sevdiğin bir manzara. Şifreli saklanır.</p>'}
    <input type="file" id="fotoIn" accept="image/*" hidden data-chg="fotoSec">${photoUrl ? `<button class="btn" type="button" data-act="fotoDuzen">${IC.image}Boyutu ve konumu ayarla</button>` : ""}<div class="${photoUrl ? "grid2" : ""}"><button class="btn soft block" type="button" data-act="fotoAc">${IC.image}${photoUrl ? "Değiştir" : "Fotoğraf seç"}</button>${photoUrl ? '<button class="btn danger" type="button" data-act="fotoKaldir">Kaldır</button>' : ""}</div></div>` };
let yaziSekme = "not";
P.yazi = { t: "Yazı tipleri", parent: "gorunum", tab: "menu", r: () => {
  const not = yaziSekme === "not", secili = not ? (tema.yaziNot || "Palatino") : (tema.yaziGenel || "San Francisco");
  const liste = YAZILAR.filter((y) => (not || OKUNUR.includes(y[2])) && fontVarMi(y[1]));
  const gruplar = [...new Set(liste.map((y) => y[2]))];
  const ornek = not ? "Bugün de yanındayım. — Süleyman" : "Güzel bir kahvaltıyla başla";
  return `<div class="seg"><button type="button" data-act="yaziSekme" data-v="not" aria-pressed="${not}">Notlar ve selam</button><button type="button" data-act="yaziSekme" data-v="genel" aria-pressed="${!not}">Uygulamanın geneli</button></div>
  <p class="hint">${not ? "Süleyman'ın notları, karşılama yazısı ve alıntılar bu yazıyla görünür." : "Menüler, listeler ve düğmeler bu yazıyla görünür. Okunması kolay olanlar listelendi."} Bu cihazda ${liste.length} yazı tipi var. Hepsi telefonun kendi yazıları; internetten bir şey indirilmez.</p>
  ${gruplar.map((gr) => `<p class="eyebrow">${gr}</p><div class="fontlist">${liste.filter((y) => y[2] === gr).map((y) => `<button type="button" data-act="yaziSec" data-v="${esc(y[0])}" aria-pressed="${secili === y[0]}" style="font-family:${esc(y[1])};font-style:${y[3] ? "italic" : "normal"}"><span class="fn">${esc(y[0])}</span><span class="fo">${esc(ornek)}</span></button>`).join("")}</div>`).join("")}`;
} };
ACT.yaziSekme = (b) => { yaziSekme = b.dataset.v; rerender(); };
ACT.yaziSec = (b) => { const v = b.dataset.v, varsayilan = yaziSekme === "not" ? "Palatino" : "San Francisco"; tema[yaziSekme === "not" ? "yaziNot" : "yaziGenel"] = v === varsayilan ? undefined : v; lsSet(LS_TEMA, tema); applyFonts(); rerender(); toast(`Yazı tipi: ${v}`); };
ACT.pAd = (el) => { data.profil.ad = el.value.trim(); save(); };
ACT.setMod = (b) => { tema.mod = b.dataset.v; lsSet(LS_TEMA, tema); applyTheme(); rerender(); };
ACT.setBoyut = (b) => { tema.boyut = +b.dataset.v; lsSet(LS_TEMA, tema); applyTheme(); rerender(); };
const _setTema = ACT.setTema; ACT.setTema = (b) => { _setTema(b); if(data && cur.name === "gorunum") rerender(); };

/* Fotoğraf (şifreli) */
let photoUrl = null;
async function loadPhoto(){ if(!data.fotoId) return; try { const r = await fotoGet(data.fotoId); const buf = await decBytes(key, r.iv, r.ct); photoUrl = URL.createObjectURL(new Blob([buf], { type: "image/jpeg" })); await fotoOlc(); if(cur.name === "bugun" || cur.name === "gorunum") rerender(); } catch(e){} }
const ORANLAR = [["16/9", "Geniş"], ["4/3", "Orta"], ["1/1", "Kare"], ["3/4", "Uzun"]];
function fotoOlc(){ return new Promise((res) => { const a = data.fotoAyar = Object.assign({ oran: "4/3", z: 1, cx: 0.5, cy: 0.5 }, data.fotoAyar || {}); if(a.w && a.h) return res(); const i = new Image(); i.onload = () => { a.w = i.naturalWidth; a.h = i.naturalHeight; res(); }; i.onerror = res; i.src = photoUrl; }); }
function fotoGeo(a){
  const [p, q] = a.oran.split("/").map(Number), R = p / q, H = 1 / R, base = Math.max(1 / a.w, H / a.h), dw = a.w * base * a.z, dh = a.h * base * a.z;
  const kx = Math.min(1 - 0.5 / dw, Math.max(0.5 / dw, a.cx)), ky = Math.min(1 - (H / 2) / dh, Math.max((H / 2) / dh, a.cy));
  return { H, dw, dh, kx, ky, left: 0.5 - kx * dw, top: H / 2 - ky * dh };
}
function fotoStil(a){ if(!a || !a.w) return "width:100%;height:100%;object-fit:cover"; const g = fotoGeo(a); return `width:${g.dw * 100}%;height:${g.dh / g.H * 100}%;left:${g.left * 100}%;top:${g.top / g.H * 100}%`; }
const fotoHtml = (yer) => { const a = data.fotoAyar || { oran: "4/3" }; return `<div class="photoframe" style="aspect-ratio:${a.oran}" ${yer === "bugun" ? 'data-act="fotoDuzen"' : ""}><img src="${photoUrl}" alt="" style="${fotoStil(data.fotoAyar)}" draggable="false"></div>`; };
let fotoYedek = null;
ACT.fotoDuzen = async () => {
  if(!photoUrl) return; await fotoOlc(); fotoYedek = clone(data.fotoAyar);
  const ciz = () => { const a = data.fotoAyar;
    $("overlay").innerHTML = `<div class="cook"><div class="row between"><h2>Fotoğrafı ayarla</h2><button class="btn ghost small" type="button" data-act="fotoIptal">Vazgeç</button></div>
      <div class="photoframe edit" id="fotoEd" style="aspect-ratio:${a.oran}"><img id="fotoEdImg" src="${photoUrl}" alt="" style="${fotoStil(a)}" draggable="false"><span class="ipucu">Sürükleyerek kaydır</span></div>
      <span class="lb">Yakınlaştır</span><input id="fotoZ" type="range" min="1" max="3" step="0.01" value="${a.z}" data-inp="fotoZoom">
      <span class="lb">Biçim</span><div class="seg">${ORANLAR.map(([o, l]) => `<button type="button" data-act="fotoOran" data-v="${o}" aria-pressed="${a.oran === o}">${l}</button>`).join("")}</div>
      <div class="grid2" style="margin-top:auto"><button class="btn soft" type="button" data-act="fotoSifirla">Sıfırla</button><button class="btn" type="button" data-act="fotoKaydet">Kaydet</button></div></div>`;
    const fr = $("fotoEd"); let son = null;
    fr.addEventListener("pointerdown", (e) => { son = [e.clientX, e.clientY]; fr.setPointerCapture(e.pointerId); fr.classList.add("tut"); });
    fr.addEventListener("pointermove", (e) => { if(!son) return; const g = fotoGeo(a), W = fr.clientWidth; a.cx = g.kx - (e.clientX - son[0]) / (g.dw * W); a.cy = g.ky - (e.clientY - son[1]) / (g.dh * W); const g2 = fotoGeo(a); a.cx = g2.kx; a.cy = g2.ky; son = [e.clientX, e.clientY]; $("fotoEdImg").setAttribute("style", fotoStil(a)); });
    const bit = () => { son = null; fr.classList.remove("tut"); }; fr.addEventListener("pointerup", bit); fr.addEventListener("pointercancel", bit);
  };
  ACT._fotoCiz = ciz; ciz();
};
ACT.fotoZoom = (el) => { const a = data.fotoAyar; a.z = +el.value; const g = fotoGeo(a); a.cx = g.kx; a.cy = g.ky; $("fotoEdImg").setAttribute("style", fotoStil(a)); };
ACT.fotoOran = (b) => { data.fotoAyar.oran = b.dataset.v; ACT._fotoCiz(); };
ACT.fotoSifirla = () => { Object.assign(data.fotoAyar, { z: 1, cx: 0.5, cy: 0.5 }); ACT._fotoCiz(); };
ACT.fotoKaydet = () => { save(); $("overlay").innerHTML = ""; rerender(); toast("Fotoğraf ayarlandı."); };
ACT.fotoIptal = () => { if(fotoYedek) data.fotoAyar = fotoYedek; $("overlay").innerHTML = ""; rerender(); };
function processImage(file, enFazla){ return new Promise((res, rej) => { const u = URL.createObjectURL(file), img = new Image(); img.onload = () => { const sc = Math.min(1, (enFazla || 1400) / Math.max(img.naturalWidth, img.naturalHeight)); const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * sc); c.height = Math.round(img.naturalHeight * sc); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob((b) => b ? res(b) : rej(), "image/jpeg", .82); }; img.onerror = () => { URL.revokeObjectURL(u); rej(); }; img.src = u; }); }
ACT.fotoAc = () => $("fotoIn").click();
ACT.fotoSec = async (el) => { const f = el.files[0]; if(!f) return; try { const blob = await processImage(f); const id = uid("f"); await fotoPut(id, await encBytes(key, await blob.arrayBuffer())); if(data.fotoId) await fotoDel(data.fotoId).catch(() => {}); data.fotoId = id; data.fotoAyar = { oran: "4/3", z: 1, cx: 0.5, cy: 0.5 }; photoUrl && URL.revokeObjectURL(photoUrl); photoUrl = URL.createObjectURL(blob); await fotoOlc(); await save(); rerender(); ACT.fotoDuzen(); } catch(e){ toast("Fotoğraf okunamadı."); } };
ACT.fotoKaldir = async () => { if(data.fotoId) await fotoDel(data.fotoId).catch(() => {}); data.fotoId = null; data.fotoAyar = null; save(); photoUrl && URL.revokeObjectURL(photoUrl); photoUrl = null; rerender(); };

P.guvenlik = { t: "Gizlilik ve güvenlik", parent: "menu", tab: "menu", r: () => {
  const v = data.ayar.otoKilit ?? 60;
  return `<div class="card"><h2>Otomatik kilit</h2><p class="muted small">Uygulamadan çıktıktan ne kadar sonra kilitlensin?</p><div class="seg">${[[0, "Hemen"], [60, "1 dk"], [300, "5 dk"]].map(([k, l]) => `<button type="button" data-act="otoKilit" data-v="${k}" aria-pressed="${v === k}">${l}</button>`).join("")}</div></div>
  <div class="card"><label class="toggle"><span><b>10 yanlış PIN'de her şeyi sil</b><br><span class="muted small">Telefon başkasının eline geçerse verilerin okunamaz. Açarsan düzenli yedek al.</span></span><input type="checkbox" data-chg="wipeSet" ${lsGet(LS_WIPE, false) ? "checked" : ""}></label></div>
  <div class="card"><h2>PIN'i değiştir</h2><div class="grid2"><input class="pin" id="c1" type="password" inputmode="numeric" maxlength="8" placeholder="Yeni"><input class="pin" id="c2" type="password" inputmode="numeric" maxlength="8" placeholder="Tekrar"></div><button class="btn soft" type="button" data-act="pinDegis">PIN'i değiştir</button><p class="msg" id="cMsg"></p></div>
  <div class="card"><h2>Süleyman'ın notları</h2><p class="muted small">${data.kisisel ? "Notlar açık. Süleyman yeni notlar eklediyse anahtar kelimeyle güncelleyebilirsin; önceki notların ve favorilerin korunur." : "Notlar henüz açılmadı."}</p><input id="kwYeni" type="password" autocomplete="off" placeholder="Anahtar kelime"><button class="btn soft" type="button" data-act="kwGir">${data.kisisel ? "Notları güncelle" : "Notları aç"}</button><p class="msg" id="kwMsg"></p></div>
  <div class="card"><h2>İnternet bağlantıları</h2><p class="muted small">Uygulama internetten yalnızca bilgi alır, senin hiçbir verini göndermez.</p>
    <label class="toggle"><span><b>Hava durumu</b><br><span class="muted small">Open-Meteo'dan, sadece seçtiğin şehir için</span></span><input type="checkbox" data-chg="havaSet" ${data.ayar.hava !== false ? "checked" : ""}></label>
    <div class="field"><label class="lb" for="sehirSec">Şehir</label><select id="sehirSec" data-chg="sehirSet">${Object.keys(SEHIRLER).map((k) => `<option ${data.ayar.sehir === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
    <label class="toggle"><span><b>Kitap bilgisi</b><br><span class="muted small">Open Library'den, sadece aradığın kitap adı için</span></span><input type="checkbox" data-chg="kitapNetSet" ${data.ayar.kitapNet !== false ? "checked" : ""}></label></div>
  <div class="card"><h2>Uygulanan önlemler</h2><ul class="small muted" style="margin:0;padding-left:1.1rem;display:flex;flex-direction:column;gap:4px">
    <li>Tüm veriler bu telefonda, PIN'inden türetilen anahtarla AES-256 ile şifreli tutulur.</li><li>Uygulama yalnızca hava durumu ve kitap bilgisi için iki adrese bağlanabilir; başka her bağlantı bir güvenlik kuralıyla engellenmiştir. Senin verilerin hiçbir yere gönderilmez. Reklam ya da takip kodu yoktur.</li><li>Süleyman'ın notları ayrıca şifrelidir; uygulamanın kodunu inceleyen biri notları okuyamaz.</li><li>Arka plana geçince ekran örtülür, belirlediğin sürede kilitlenir.</li><li>Yanlış PIN denemeleri giderek uzayan bekleme süreleriyle sınırlanır.</li><li>Fotoğraflardaki konum ve cihaz bilgileri silinir.</li></ul></div>
  <div class="card"><h2>Tüm verileri sil</h2><button class="btn danger" type="button" data-act="hepsiniSil">Tüm verileri sil</button></div>`;
} };
ACT.havaSet = (el) => { data.ayar.hava = el.checked; hava = null; save(); if(el.checked) havaGetir(); };
ACT.sehirSet = (el) => { data.ayar.sehir = el.value; hava = null; save(); havaGetir(); };
ACT.kitapNetSet = (el) => { data.ayar.kitapNet = el.checked; save(); };
ACT.otoKilit = (b) => { data.ayar.otoKilit = +b.dataset.v; save(); rerender(); };
ACT.wipeSet = (el) => lsSet(LS_WIPE, el.checked);
ACT.pinDegis = async () => {
  const p1 = $("c1").value, p2 = $("c2").value;
  if(!validPin(p1)) return say("cMsg", "err", "PIN 4 ile 8 rakam arasında olmalı."); if(p1 !== p2) return say("cMsg", "err", "İki PIN aynı değil.");
  say("cMsg", "", "Değiştiriliyor…");
  const ns = crypto.getRandomValues(new Uint8Array(16)), nk = await deriveKey(p1, ns, ITER);
  for(const fid of tumFotoIdleri()){ const r = await fotoGet(fid); if(r){ const plain = await decBytes(key, r.iv, r.ct); await fotoPut(fid, await encBytes(nk, plain)); } }
  key = nk; salt = ns; await save(); say("cMsg", "ok", "PIN değişti. Eski yedekler eski PIN'le açılır; yeni bir yedek al.");
};
ACT.hepsiniSil = (b) => confirmTwice(b, "Emin misin? Geri alınamaz", async () => { await clearAll(); lsDel(LS_FAIL); lock(); });

P.yedek = { t: "Yedek", parent: "menu", tab: "menu", r: () => `
  <div class="card"><h2>Yedek al</h2><p class="muted small">Verilerin sadece bu telefonda. Telefon kaybolursa ya da uygulama silinirse veriler de gider. <b>Haftada bir yedek al</b> ve iCloud Drive'a kaydet. Yedek dosyası da PIN'inle şifrelidir.</p>
    <span class="pill">${data.lastBackup ? "Son yedek: " + esc(trShort(data.lastBackup.slice(0, 10))) : "Henüz yedek alınmadı"}</span>
    <button class="btn" type="button" data-act="yedekAl">${IC.download}Yedek al</button><p class="msg" id="yMsg"></p></div>
  <div class="card"><h2>Yedekten geri yükle</h2><p class="muted small">Yedekteki veriler bu telefondakilerin yerine geçer.</p><input class="pin" id="yPin" type="password" inputmode="numeric" maxlength="8" placeholder="Yedeği aldığın PIN"><input type="file" id="yFile" accept=".json,application/json" hidden data-chg="yedekYukle"><button class="btn soft" type="button" data-act="yedekSec">Yedek dosyası seç</button><p class="msg" id="yMsg2"></p></div>` };
async function shareFile(name, text, mime){
  const file = new File([text], name, { type: mime });
  if(navigator.canShare && navigator.canShare({ files: [file] })){ try { await navigator.share({ files: [file], title: name }); return "shared"; } catch(e){ if(e && e.name === "AbortError") return "cancel"; } }
  const u = URL.createObjectURL(file), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000); return "downloaded";
}
ACT.yedekAl = async () => {
  say("yMsg", "", "Hazırlanıyor…"); data.lastBackup = new Date().toISOString(); await save();
  const fotolar = []; for(const fid of tumFotoIdleri()){ const r = await fotoGet(fid); if(r) fotolar.push({ id: fid, iv: b64(r.iv), ct: b64(r.ct) }); }
  const r = await shareFile(`gunlugum-yedek-${today()}.json`, JSON.stringify({ tur: "gunum-yedek", v: 1, kasa: await kvGet("kasa"), fotolar }), "application/json");
  if(r === "cancel") return say("yMsg", "", "İptal edildi."); say("yMsg", "ok", "Yedek hazır. \"Dosyalar'a Kaydet\" ile iCloud Drive'a kaydet.");
};
ACT.yedekSec = () => { if(!validPin($("yPin").value)) return say("yMsg2", "err", "Önce yedeği aldığın PIN'i yaz."); $("yFile").value = ""; $("yFile").click(); };
ACT.yedekYukle = async (el) => {
  const f = el.files[0]; if(!f) return; say("yMsg2", "", "Açılıyor…");
  try { const j = JSON.parse(await f.text()); const r = await openKasa($("yPin").value, j.kasa);
    data = Object.assign(yeniVeri(""), r.data);
    for(const fo of j.fotolar || []){ const plain = await decBytes(r.key, unb64(fo.iv), unb64(fo.ct)); await fotoPut(fo.id, await encBytes(key, plain)); }
    await save(); photoUrl = null; loadPhoto(); say("yMsg2", "ok", "Yedek geri yüklendi."); toast("Yedek geri yüklendi.");
  } catch(e){ say("yMsg2", "err", "Yedek açılamadı. PIN yanlış ya da dosya bu uygulamanın yedeği değil."); }
};

P.ipuclari = { t: "iPhone ipuçları", parent: "menu", tab: "menu", r: () => `
  <div class="card"><h2>Instagram'ı açınca hatırlatma</h2><p class="muted small">iPhone'un Kestirmeler uygulamasıyla, Instagram'ı her açtığında sana kısa bir hatırlatma gösterebilirsin. Kod gerekmez.</p>
    <ol class="steps"><li><b>Kestirmeler</b> uygulamasını aç, alttan <b>Otomasyon</b>'a dokun.</li><li><b>Yeni Otomasyon</b> (ya da sağ üstteki +) › <b>Uygulama</b>'yı seç.</li><li><b>Instagram</b>'ı seç, <b>Açıldığında</b> işaretli olsun. <b>Hemen Çalıştır</b>'ı seç, İleri'ye bas.</li><li><b>Yeni Boş Otomasyon</b> › <b>Eylem Ekle</b> › <b>Bildirim Göster</b>'i seç.</li><li>Mesaj olarak örneğin şunu yaz: <i>"Bugün kitap okudun mu? Günlüğüm'de seni bekleyen öneriler var."</i></li><li><b>Bitti</b>'ye bas. Artık Instagram her açıldığında bu hatırlatma gelir.</li></ol></div>
  <div class="card"><h2>Sosyal medyaya süre sınırı</h2><ol class="steps"><li><b>Ayarlar › Ekran Süresi › Uygulama Limitleri</b>'ne gir.</li><li><b>Limit Ekle</b> › <b>Sosyal</b>'i seç.</li><li>Günlük süreyi belirle, örneğin 45 dakika. Süre dolunca iPhone seni uyarır.</li></ol></div>
  <div class="card"><h2>Hatırlatmalar için</h2><p class="muted small">Bu uygulama arka planda bildirim gönderemez. Önemli hatırlatmalar (nöbet hazırlığı, ilaç ya da randevu) için iPhone'un <b>Anımsatıcılar</b> uygulamasını kullan. Ortak alışveriş listesi için Anımsatıcılar'da bir listeyi Süleyman'la paylaşabilirsin.</p></div>` };

function kvkkHtml(){ return `
  <div class="card"><h2>Kişisel Verilerin Korunması (KVKK) Bilgilendirmesi</h2><p class="muted small">6698 sayılı Kişisel Verilerin Korunması Kanunu çerçevesinde hazırlanmıştır. Son güncelleme: Kasım 2026.</p></div>
  <div class="card"><h3>1. Hangi veriler işlenir?</h3><p class="small">Senin girdiğin bilgiler: adın, nöbet ve çalışma takvimin (ve girdiysen eşinin takvimi), günlük görevlerin, su takibi, ruh hali, şükür notları, tarif notların, alışveriş ve dondurucu listeleri, örgü, kitap ve film kayıtların, eklediğin fotoğraflar (albümdeki en fazla 100 fotoğraf dahil) ve takvime yüklediğin çalışma listeleri (fotoğraf ve PDF). Su, uyku düzeni, ruh hali ve spor gibi bilgiler KVKK md. 6 kapsamında <b>sağlık verisi</b> sayılabilir.</p></div>
  <div class="card"><h3>2. Veriler nerede tutulur?</h3><p class="small">Tüm veriler <b>yalnızca bu cihazda</b>, PIN'inden türetilen anahtarla <b>AES-256</b> yöntemiyle şifreli tutulur. Uygulama senin girdiğin verileri hiçbir sunucuya göndermez; uygulamayı yayınlayan kişi de dahil hiç kimse verilerine erişemez. Veriler cihazdan ancak senin yedek almanla çıkar. Süleyman'ın notları uygulamayla birlikte şifreli bir paket olarak gelir ve yalnızca anahtar kelimeyle açılır.</p></div>
  <div class="card"><h3>3. İnternet bağlantıları</h3><p class="small">Uygulama yalnızca şu iki hizmetten <b>bilgi alır</b>, kendisi bilgi göndermez:</p><ul class="small" style="margin:6px 0 0;padding-left:1.1rem;display:flex;flex-direction:column;gap:6px"><li><b>Open-Meteo (hava durumu):</b> Seçtiğin şehrin koordinatı gönderilir. Konum servisi kullanılmaz.</li><li><b>Open Library (kitap bilgisi ve kapak):</b> Yalnızca "internetten bul" dediğinde yazdığın kitap adı gönderilir.</li></ul><p class="small" style="margin-top:6px">Her bağlantıda bu hizmetler, internetin doğası gereği cihazının IP adresini görür. Bu bağlantıları Daha › Gizlilik ve güvenlik bölümünden kapatabilirsin; kapatınca uygulama tamamen çevrimdışı çalışır.</p></div>
  <div class="card"><h3>4. Hukuki çerçeve</h3><ul class="small" style="margin:0;padding-left:1.1rem;display:flex;flex-direction:column;gap:6px"><li><b>Kişisel kullanım istisnası:</b> KVKK md. 28/1-a'ya göre kişisel verilerin üçüncü kişilere verilmemek ve veri güvenliğine ilişkin yükümlülüklere uyulmak kaydıyla, gerçek kişiler tarafından tamamen kendisiyle veya aynı konutta yaşayan aile fertleriyle ilgili faaliyetler kapsamında işlenmesine Kanun uygulanmaz. Bu uygulama bu amaçla, kişisel ve aile içi kullanım için tasarlanmıştır.</li><li><b>Özel nitelikli veriler:</b> Sağlık verileri KVKK md. 6 kapsamında daha sıkı korunur (7499 sayılı Kanunla 2024'te değiştirilmiştir). Bu nedenle uygulama bu verileri yalnızca cihazda ve şifreli tutar.</li><li><b>Veri güvenliği:</b> KVKK md. 12, verilerin hukuka aykırı erişime karşı korunması için gerekli tedbirlerin alınmasını öngörür. Şifreleme, PIN kilidi ve otomatik kilit bu amaca hizmet eder.</li></ul></div>
  <div class="card"><h3>5. Senin sorumlulukların</h3><ul class="small" style="margin:0;padding-left:1.1rem;display:flex;flex-direction:column;gap:6px"><li>PIN'ini kimseyle paylaşma, telefonunun ekran kilidini açık tut.</li><li>Yedek dosyalarını güvenli bir yerde sakla.</li><li>Başka kişilerin bilgilerini gereğinden fazla yazma.</li></ul></div>
  <div class="card"><h3>Kanunun tam metni</h3><p class="small">6698 sayılı Kişisel Verilerin Korunması Kanunu'nun güncel ve resmî metni mevzuat.gov.tr'de yer alır.</p><a class="btn soft" href="${KANUN_URL}" target="_blank" rel="noopener noreferrer">Kanunu aç</a>${lsGet(LS_KVKK, null) ? `<p class="tiny muted">Aydınlatma metnini ${esc(trShort(lsGet(LS_KVKK, {}).tarih.slice(0, 10)))} tarihinde onayladın.</p>` : ""}</div>
  <div class="card"><h3>Hakkında</h3><p class="small">Günlüğüm, kişisel kullanım için geliştirilmiştir ve "olduğu gibi" sunulur. Uygulamadaki öneriler, tarifler, egzersizler ve bilgiler genel amaçlıdır; tıbbi, beslenme ya da hukuki danışmanlık yerine geçmez. Hava durumu ve kitap bilgileri üçüncü taraf hizmetlerden gelir; doğruluğu garanti edilmez. © 2026 Süleyman Altundağ. Tüm hakları saklıdır.</p></div>`; }
P.kvkk = { t: "KVKK ve hakkında", parent: "menu", tab: "menu", r: kvkkHtml };

/* ---------- 14b. YENİ ÖZELLİKLER ---------- */

/* Elimde ne var? */
const ELIMDE = {
  "Sebze ve meyve": ["domates", "soğan", "patates", "havuç", "kabak", "patlıcan", "biber", "ıspanak", "brokoli", "karnabahar", "mantar", "pırasa", "lahana", "salatalık", "marul", "roka", "bezelye", "taze fasulye", "mısır", "balkabağı", "tatlı patates", "avokado", "limon", "maydanoz", "dereotu", "sarımsak", "elma", "muz", "çilek", "portakal"],
  "Et, tavuk, balık": ["tavuk", "hindi", "kıyma", "dana", "somon", "ton balığı", "levrek", "karides", "yumurta"],
  "Süt ürünleri": ["yoğurt", "süt", "beyaz peynir", "kaşar", "lor", "labne", "tereyağı"],
  "Kiler": ["bulgur", "pirinç", "mercimek", "nohut", "fasulye", "barbunya", "makarna", "erişte", "yulaf", "kinoa", "un", "lavaş", "ekmek", "ceviz", "fıstık ezmesi", "tahin", "hurma"]
};
const elimdeRe = {};
const elimdeVar = (terim, metin) => (elimdeRe[terim] = elimdeRe[terim] || new RegExp("(^|[^a-zçğıöşü])" + terim, "i")).test(metin);
function elimdeSonuc(){
  const sec = data.elimde || []; if(!sec.length) return [];
  return tumTarifler().map((t) => {
    const ana = t.malz.map((m) => malzemeSatir(m, 1)).filter((m) => m.reyon !== "H" && !/(^|\s)(su|sıcak su|ılık su|soğuk su)$/.test(m.ad));
    const eslesen = ana.filter((m) => sec.some((x) => elimdeVar(x, m.ad.toLocaleLowerCase("tr"))));
    return { t, var: eslesen.length, eksik: ana.length - eslesen.length, eksikler: ana.filter((m) => !eslesen.includes(m)).map((m) => m.ad) };
  }).filter((r) => r.var > 0).sort((a, b) => a.eksik - b.eksik || b.var - a.var).slice(0, 40);
}
P.elimde = { t: "Elimde ne var?", parent: "mutfak", tab: "mutfak", r: () => {
  const sec = data.elimde || [], sonuc = elimdeSonuc();
  return `<div class="card tint"><p class="small">Dolabında, buzdolabında olanları seç. Tuz, baharat, yağ ve salça gibi temel malzemelerin evde olduğu varsayılır. En az eksiği olan tarifler üstte çıkar.</p></div>
  ${Object.entries(ELIMDE).map(([gr, L]) => `<p class="eyebrow">${gr}</p><div class="chips">${L.map((x) => `<button class="chip" type="button" data-act="elimdeTik" data-v="${esc(x)}" aria-pressed="${sec.includes(x)}">${esc(x)}</button>`).join("")}</div>`).join("")}
  ${sec.length ? `<button class="btn ghost small" type="button" data-act="elimdeTemizle">Seçimleri temizle (${sec.length})</button>` : ""}
  ${sec.length ? `<p class="eyebrow">Yapabileceklerin</p>${sonuc.length ? `<div class="list">${sonuc.map((r) => `<button class="li" type="button" data-act="go" data-p="tarif" data-arg="${r.t.id}" style="background:none;border:0;border-bottom:1px solid var(--line);text-align:left;width:100%"><span class="grow"><span class="t">${esc(r.t.ad)}</span><br><span class="s">${r.eksik === 0 ? '<b style="color:var(--ok)">Her şey elinde</b>' : `Eksik: ${esc(r.eksikler.slice(0, 3).join(", "))}${r.eksikler.length > 3 ? ` +${r.eksikler.length - 3}` : ""}`} · ${r.t.sure} dk</span></span><span class="chev">›</span></button>`).join("")}</div>` : '<div class="empty">Bu malzemelerle eşleşen tarif bulunamadı.</div>'}` : ""}`;
} };
ACT.elimdeTik = (b) => { const a = data.elimde || (data.elimde = []), v = b.dataset.v, i = a.indexOf(v); if(i >= 0) a.splice(i, 1); else a.push(v); save(); const y = window.scrollY; rerender(); window.scrollTo(0, y); };
ACT.elimdeTemizle = () => { data.elimde = []; save(); rerender(); };

/* Takvime aktar (.ics) */
const icsTarih = (d, hhmm) => d.replace(/-/g, "") + "T" + hhmm.replace(":", "") + "00";
function icsUret(suleymanDa){
  const satir = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gunum//TR", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Mesai ve nöbetler"];
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  let n = 0; const bas = today();
  ["ben"].concat(suleymanDa ? ["s"] : []).forEach((k) => {
    const t = tk(k);
    Object.keys(t).sort().forEach((d) => {
      const v = VARDIYA[t[d]]; if(d < bas || !v) return;
      const saat = vardiyaBas(t[d]), [hh, mm] = saat.split(":").map(Number), basDk = hh * 60 + mm;
      const bit = new Date(parseIso(d).getTime() + (basDk + v.saat * 60) * 60000);
      satir.push("BEGIN:VEVENT", `UID:gunum-${k}-${d}@gunum`, `DTSTAMP:${stamp}`, `DTSTART:${icsTarih(d, saat)}`, `DTEND:${icsTarih(iso(bit), `${pad(bit.getHours())}:${pad(bit.getMinutes())}`)}`,
        `SUMMARY:${k === "s" ? "Süleyman: " : ""}${v.ad}`);
      if(k === "ben"){
        if(v.tip === "n") satir.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Yarın nöbetin var. Hazırlığını yaptın mı?", `TRIGGER:-PT${basDk + 240}M`, "END:VALARM");
        satir.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${v.ad} 1 saat sonra başlıyor. Kolay gelsin!`, "TRIGGER:-PT60M", "END:VALARM");
      }
      satir.push("END:VEVENT"); n++;
    });
  });
  satir.push("END:VCALENDAR");
  return { metin: satir.join("\r\n"), n };
}
P.takvimAktar = { t: "Takvime aktar", parent: "takvim", tab: "takvim", r: () => {
  const gelecek = Object.keys(data.takvim).filter((d) => d >= today() && VARDIYA[data.takvim[d]]).length;
  return `<div class="card tint"><p class="small">Mesai ve nöbetlerini iPhone'un kendi <b>Takvim</b> uygulamasına aktarırsan, gece nöbetinden önceki akşam 20:00'de <b>"Yarın nöbetin var, hazırlığını yaptın mı?"</b> bildirimini telefonun kendisi gönderir. Her mesaiden 1 saat önce de hatırlatır. Uygulama kapalı olsa bile çalışır.</p></div>
  <div class="card"><label class="toggle"><span>Süleyman'ın mesailerini de ekle</span><input type="checkbox" id="icsS" ${data.ayar.icsS ? "checked" : ""}></label>
    <button class="btn" type="button" data-act="icsAl">${IC.calendar}${gelecek} mesaiyi Takvim'e aktar</button><p class="msg" id="icsMsg"></p>
    <p class="hint">Başlangıç saatleri: Takvim › Takvim ayarları.</p></div>
  <div class="card"><h3>Nasıl çalışır?</h3><ol class="steps"><li>Düğmeye basınca bir takvim dosyası hazırlanır.</li><li>Açılan ekranda <b>"Tümünü Ekle"</b>'ye ya da paylaş menüsünden <b>Takvim</b>'e dokun.</li><li>Liste değişince tekrar aktar. Aynı mesai iki kez görünürse Takvim'den eskisini sil.</li></ol></div>`;
} };
ACT.icsAl = async () => {
  const sDa = $("icsS").checked; data.ayar.icsS = sDa; save();
  const { metin, n } = icsUret(sDa);
  if(!n) return say("icsMsg", "err", "Bugünden sonra işaretlenmiş mesai yok. Önce takvimde mesailerini işaretle.");
  const file = new File([metin], "mesailer.ics", { type: "text/calendar" });
  try { if(navigator.canShare && navigator.canShare({ files: [file] })){ await navigator.share({ files: [file] }); say("icsMsg", "ok", "Paylaş menüsünden Takvim'i seç."); return; } } catch(e){ if(e && e.name === "AbortError") return; }
  const u = URL.createObjectURL(file), a = document.createElement("a"); a.href = u; a.download = "mesailer.ics"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 15000);
  say("icsMsg", "ok", `${n} mesai hazırlandı. Açılan ekranda "Tümünü Ekle"ye bas.`);
};

/* Ev egzersizleri */
const EGZERSIZ = [
  { id: "ertesi", ad: "Nöbet ertesi esneme", dk: 10, renk: "ertesi", not: "Yorgun bedenini zorlamadan açar. Yavaş nefes al.", h: [["Boyun yanları", 60, "Başını yavaşça sağ omzuna, sonra sol omzuna eğ. Her yönde 15 saniye bekle."], ["Omuz çevirme", 60, "Omuzlarını önden arkaya büyük daireler çizerek çevir."], ["Kedi ve inek", 60, "Dört ayak üzerinde sırtını yukarı yuvarla, sonra çukurlaştır. Nefesinle eşleştir."], ["Çocuk pozu", 90, "Dizlerinin üstüne otur, kollarını öne uzatıp alnını yere bırak."], ["Göğüs açma", 60, "Kolunu duvara daya, gövdeni hafifçe öbür yöne çevir. Yarı sürede taraf değiştir."], ["Kalça önü esneme", 90, "Bir diz yerde, diğer ayak önde. Kalçanı hafifçe öne it. Yarı sürede taraf değiştir."], ["Arka bacak esneme", 60, "Oturup bacaklarını uzat, sırtın düz biçimde öne eğil."], ["Dizleri göğse çekme", 60, "Sırtüstü yat, dizlerini göğsüne sar, hafifçe sağa sola sallan."], ["Derin nefes", 60, "4 sayıda burundan al, 6 sayıda ağızdan ver."]] },
  { id: "sabah", ad: "Sabah uyanış", dk: 7, renk: "izin", not: "Güne enerjik başlamak için.", h: [["Yerinde yürüme", 60, "Kollarını sallayarak yerinde yürü."], ["Kol çevirme", 45, "Kollarını yana açıp küçükten büyüğe daireler çiz."], ["Yana esneme", 45, "Bir kolunu başının üstünden karşı tarafa uzat. Yarı sürede değiştir."], ["Squat", 45, "Ayaklar omuz genişliğinde, sandalyeye oturur gibi yavaşça çömel ve kalk."], ["Dinlen", 15, "Nefesini topla."], ["Duvar şınavı", 45, "Ellerini duvara daya, göğsünü duvara yaklaştırıp uzaklaştır."], ["Kalça köprüsü", 45, "Sırtüstü, dizler bükük. Kalçanı kaldır, 2 saniye tut, indir."], ["Kedi ve inek", 45, "Sırtını yavaşça yuvarla ve çukurlaştır."], ["Ayak bileği çevirme", 30, "Her iki yöne çevir."], ["Derin nefes", 60, "Gözlerini kapat, üç derin nefes al."]] },
  { id: "bacak", ad: "Uzun ayakta kalma sonrası", dk: 8, renk: "mesai", not: "Bacak ve bel için rahatlatıcı.", h: [["Bacaklar duvarda", 120, "Sırtüstü yat, bacaklarını duvara dayayıp dinlen."], ["Ayak bileği çevirme", 45, "Bacaklar duvardayken bileklerini çevir."], ["Baldır esneme", 60, "Ellerini duvara daya, bir bacağı geride düz tut. Yarı sürede değiştir."], ["Figür 4 esneme", 90, "Sırtüstü, bir ayak bileğini öbür dizin üstüne koy, bacağı göğsüne çek. Yarı sürede değiştir."], ["Bel dönüşü", 90, "Sırtüstü, dizleri bir yana yatır, başını öbür yana çevir. Yarı sürede değiştir."], ["Çocuk pozu", 75, "Alnını yere bırak, nefes al."]] },
  { id: "boyun", ad: "Boyun ve omuz", dk: 6, renk: "mesai", not: "Gergin omuzlar için kısa bir mola.", h: [["Boyun yanları", 60, "Başını yavaşça yanlara eğ."], ["Çene içe çekme", 45, "Çeneni geriye çek, 3 saniye tut, bırak."], ["Omuz silkme", 45, "Omuzlarını kulaklarına kaldır, bırak."], ["Omuz çevirme", 45, "Geriye doğru büyük daireler."], ["Kürek kemiği sıkıştırma", 45, "Kürek kemiklerini birbirine yaklaştır, 3 saniye tut."], ["Kol çapraz esneme", 60, "Bir kolu göğsünün önünden karşıya çek. Yarı sürede değiştir."], ["Derin nefes", 60, "Omuzlarını bırakarak nefes ver."]] },
  { id: "hareket", ad: "İzin günü hareket", dk: 20, renk: "izin", not: "Hafif tempolu, iki turlu bir program.", h: [["Isınma: yerinde yürüme", 120, "Kollarını sallayarak tempolu yürü."], ["Squat", 45, "Yavaş ve kontrollü."], ["Dinlen", 15, ""], ["Duvar şınavı", 45, "Göğsünü duvara yaklaştır, uzaklaştır."], ["Dinlen", 15, ""], ["Geri adım", 45, "Bir ayağı geri at, dizini hafifçe bük, geri gel. Ayakları değiştirerek."], ["Dinlen", 15, ""], ["Kalça köprüsü", 45, "Kalçanı kaldır, tut, indir."], ["Dinlen", 15, ""], ["Plank (dizler yerde)", 30, "Dirsekler omuz altında, gövde düz."], ["Dinlen", 30, ""], ["Yana adım", 60, "Sağa sola adım atarak kollarını salla."], ["2. tur: Squat", 45, ""], ["Dinlen", 15, ""], ["Duvar şınavı", 45, ""], ["Dinlen", 15, ""], ["Geri adım", 45, ""], ["Dinlen", 15, ""], ["Kalça köprüsü", 45, ""], ["Dinlen", 15, ""], ["Plank (dizler yerde)", 30, ""], ["Dinlen", 30, ""], ["Yana adım", 60, ""], ["Soğuma: arka bacak esneme", 60, "Oturup öne eğil."], ["Soğuma: çocuk pozu", 60, "Nefesini yavaşlat."], ["Derin nefes", 60, ""]] },
  { id: "uyku", ad: "Uyku öncesi gevşeme", dk: 8, renk: "nobet", not: "Yatmadan önce zihni ve bedeni yavaşlatır.", h: [["Kutu nefes", 120, "4 sayıda al, 4 tut, 4 ver, 4 bekle."], ["Çocuk pozu", 90, "Alnını yere bırak."], ["Bel dönüşü", 90, "Sırtüstü, dizleri yanlara yatır. Yarı sürede değiştir."], ["Bacaklar duvarda", 120, "Gözlerini kapat."], ["Beden taraması", 60, "Ayaklarından başına kadar her bölgeyi gevşet."]] }
];
P.egzersiz = { t: "Ev egzersizleri", parent: "menu", tab: "menu", r: () => {
  const ey = data.egzersiz || {}, buAy = Object.keys(ey).filter((d) => d.startsWith(today().slice(0, 7))).reduce((a, d) => a + ey[d], 0);
  return `<div class="card tint"><p class="small">Ekipman gerekmez, salonda ya da yatak odasında yapılır. Süre sayacı seni hareketten harekete geçirir.</p><p class="tiny muted">Ağrı ya da baş dönmesi hissedersen dur. Hamilelik, sakatlık ya da bir sağlık durumun varsa önce doktoruna danış.</p></div>
  ${buAy ? `<p class="muted small">Bu ay ${buAy} program tamamladın.</p>` : ""}
  ${EGZERSIZ.map((e) => `<button class="card" type="button" data-act="egzBasla" data-id="${e.id}" style="text-align:left;border-left:4px solid var(--${e.renk})"><div class="row between"><h2>${e.ad}</h2><span class="pill">${e.dk} dk</span></div><p class="muted small">${e.not} · ${e.h.filter((x) => x[0] !== "Dinlen").length} hareket</p></button>`).join("")}`;
} };
let egz = null, egzH = null;
function egzCiz(){
  const e = egz.prog, [ad, sn, acik] = e.h[egz.i], kalan = Math.max(0, Math.ceil((egz.bitis - Date.now()) / 1000)), sonraki = e.h[egz.i + 1];
  $("overlay").innerHTML = `<div class="cook"><div class="row between"><span class="eyebrow">${esc(e.ad)} · ${egz.i + 1}/${e.h.length}</span><button class="btn ghost small" type="button" data-act="egzKapat">Bitir</button></div>
    <div class="stepbig" style="text-align:center;align-items:center"><span class="eyebrow">${ad === "Dinlen" ? "Mola" : "Şimdi"}</span><p style="font-size:1.6rem">${esc(ad)}</p><div class="egzsayac">${pad(Math.floor((egz.dur ? egz.kalanDur : kalan) / 60))}:${pad((egz.dur ? egz.kalanDur : kalan) % 60)}</div><p class="muted">${esc(acik)}</p></div>
    ${sonraki ? `<p class="muted small" style="text-align:center">Sıradaki: ${esc(sonraki[0])}</p>` : ""}
    <div class="grid2"><button class="btn soft" type="button" data-act="egzDur">${egz.dur ? "Devam" : "Duraklat"}</button><button class="btn" type="button" data-act="egzAtla">${sonraki ? "Atla" : "Bitir"}</button></div></div>`;
}
function egzGec(){ egz.i++; if(egz.i >= egz.prog.h.length) return egzBitti(); egz.bitis = Date.now() + egz.prog.h[egz.i][1] * 1000; beep(); egzCiz(); }
function egzBitti(){
  clearInterval(egzH); egzH = null; const d = today(); data.egzersiz = data.egzersiz || {}; data.egzersiz[d] = (data.egzersiz[d] || 0) + 1;
  const g = gun(), id = hashStr("Spor: " + (data.rutin.sporTur || "egzersiz")); if(data.rutin.sporGun.includes((new Date().getDay() + 6) % 7)) g.tik[id] = true;
  save(); ACT.egzKapat(); celebrate("Program tamam. Ellerine, bacaklarına sağlık!");
}
ACT.egzBasla = async (b) => {
  const prog = EGZERSIZ.find((x) => x.id === b.dataset.id); egz = { prog, i: 0, bitis: Date.now() + prog.h[0][1] * 1000, dur: false };
  try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume && audioCtx.resume(); } catch(e){}
  try { wakeLock = await navigator.wakeLock?.request("screen"); } catch(e){}
  egzCiz(); clearInterval(egzH); egzH = setInterval(() => { if(!egz || egz.dur) return; if(Date.now() >= egz.bitis) egzGec(); else { const el = document.querySelector(".egzsayac"); if(el){ const k = Math.ceil((egz.bitis - Date.now()) / 1000); el.textContent = `${pad(Math.floor(k / 60))}:${pad(k % 60)}`; } } }, 250);
};
ACT.egzDur = () => { if(egz.dur){ egz.bitis = Date.now() + egz.kalanDur * 1000; egz.dur = false; } else { egz.kalanDur = Math.max(0, Math.ceil((egz.bitis - Date.now()) / 1000)); egz.dur = true; } egzCiz(); };
ACT.egzAtla = () => egzGec();
ACT.egzKapat = () => { clearInterval(egzH); egzH = null; egz = null; ACT.pisirKapat(); if(cur.name === "egzersiz") rerender(); };

/* Örgü hesaplayıcı */
P.orguHesap = { t: "Örgü hesaplayıcı", parent: "orgu", tab: "menu", r: () => {
  const o = data.orgu.olcu || { ilmek: 22, sira: 30 };
  return `<div class="card"><h2>1. Örnek örgü ölçün</h2><p class="muted small">10 x 10 cm'lik bir deneme parçası ör. İçinde kaç ilmek ve kaç sıra olduğunu say.</p>
    <div class="grid2"><div class="field"><label class="lb" for="ohI">10 cm'de ilmek</label><input id="ohI" type="number" inputmode="decimal" value="${o.ilmek}" data-inp="orguHesapla"></div><div class="field"><label class="lb" for="ohS">10 cm'de sıra</label><input id="ohS" type="number" inputmode="decimal" value="${o.sira}" data-inp="orguHesapla"></div></div></div>
  <div class="card"><h2>2. Ne kadar büyüklükte olacak?</h2><div class="grid2"><div class="field"><label class="lb" for="ohE">Genişlik (cm)</label><input id="ohE" type="number" inputmode="decimal" placeholder="örn. 50" data-inp="orguHesapla"></div><div class="field"><label class="lb" for="ohB">Uzunluk (cm)</label><input id="ohB" type="number" inputmode="decimal" placeholder="örn. 60" data-inp="orguHesapla"></div></div>
    <p class="orgusonuc" id="ohSonuc">Ölçüleri gir.</p></div>
  <div class="card"><h2>Eşit artırma / eksiltme</h2><div class="grid2"><div class="field"><label class="lb" for="ohM">Şu anki ilmek</label><input id="ohM" type="number" inputmode="numeric" placeholder="örn. 80" data-inp="orguHesapla"></div><div class="field"><label class="lb" for="ohA">Kaç ilmek artacak/azalacak</label><input id="ohA" type="number" inputmode="numeric" placeholder="örn. 8" data-inp="orguHesapla"></div></div>
    <p class="orgusonuc" id="ohSonuc2">Sayıları gir.</p></div>
  <p class="hint">Sonuçlar yaklaşıktır; ip ve şiş değişirse örnek ölçüyü yeniden al.</p>`;
}, after: () => ACT.orguHesapla() };
ACT.orguHesapla = () => {
  const i = parseFloat(val("ohI")), s = parseFloat(val("ohS")), e = parseFloat(val("ohE")), b = parseFloat(val("ohB")), m = parseInt(val("ohM")), a = parseInt(val("ohA"));
  if(i && s){ data.orgu.olcu = { ilmek: i, sira: s }; clearTimeout(ACT._oh); ACT._oh = setTimeout(save, 800); }
  const r1 = []; if(i && e) r1.push(`<b>${Math.round(e * i / 10)}</b> ilmek at`); if(s && b) r1.push(`<b>${Math.round(b * s / 10)}</b> sıra ör`);
  $("ohSonuc").innerHTML = r1.length ? r1.join(" · ") : "Ölçüleri gir.";
  if(m && a && a < m){ const ara = m / a, n = Math.floor(ara); $("ohSonuc2").innerHTML = `Yaklaşık her <b>${n}</b> ilmekte bir artır ya da eksilt. Sıranın sonunda ${m - n * a > 0 ? `<b>${m - n * a}</b> ilmek kalabilir; düz ör.` : "ilmek artmaz."}`; }
  else $("ohSonuc2").textContent = "Sayıları gir.";
};

/* Hava durumu (Open-Meteo, anahtar gerektirmez; yalnızca şehir koordinatı gönderilir) */
const SEHIRLER = { "Gebze": [40.80, 29.43], "Darıca": [40.77, 29.38], "İzmit": [40.77, 29.94], "Kartal": [40.89, 29.19], "Kadıköy": [40.99, 29.03], "Ankara": [39.93, 32.86], "İzmir": [38.42, 27.14], "Bursa": [40.19, 29.06], "Antalya": [36.90, 30.70], "Trabzon": [41.00, 39.72], "Iğdır": [39.92, 44.04], "Hakkari": [37.58, 43.74] };
const HAVA_KOD = (k) => k === 0 ? ["Açık", "gunes"] : k <= 3 ? ["Parçalı bulutlu", "bulut"] : k <= 48 ? ["Sisli", "bulut"] : k <= 57 ? ["Çisenti", "yagmur"] : k <= 67 ? ["Yağmurlu", "yagmur"] : k <= 77 ? ["Karlı", "kar"] : k <= 82 ? ["Sağanak", "yagmur"] : ["Fırtına", "yagmur"];
let hava = null, havaZaman = 0, havaYukleniyor = false;
async function havaGetir(){
  if(!data || data.ayar.hava === false || havaYukleniyor || (hava && Date.now() - havaZaman < 3600000)) return;
  const k = SEHIRLER[data.ayar.sehir] || SEHIRLER.Gebze; havaYukleniyor = true;
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${k[0]}&longitude=${k[1]}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FIstanbul&forecast_days=2`, { referrerPolicy: "no-referrer", credentials: "omit" });
    if(!r.ok) throw 0; hava = await r.json(); havaZaman = Date.now();
    if(cur.name === "bugun" && !onNoteScreen) rerender();
  } catch(e){ hava = null; } finally { havaYukleniyor = false; }
}
function havaHtml(){
  if(!hava || !hava.current) return "";
  const [ad, tur] = HAVA_KOD(hava.current.weather_code), d = hava.daily, yarinYagmur = d && d.precipitation_probability_max && d.precipitation_probability_max[1] >= 50;
  const t = turOf(today()), bugunYagmur = d && d.precipitation_probability_max && d.precipitation_probability_max[0] >= 50;
  const tavsiye = bugunYagmur ? "Bugün yağmur bekleniyor. Dışarı çıkarken şemsiyeni al." : tur === "gunes" && (t === "izin" || t === "ertesi") ? "Hava güzel. On dakikalık bir yürüyüş iyi gelir." : hava.current.temperature_2m < 8 ? "Hava soğuk. Sıcak bir çorba ve kalın bir hırka günü." : "";
  return `<div class="hava"><span class="hi">${HAVA_IC[tur]}</span><span class="grow"><b>${Math.round(hava.current.temperature_2m)}°</b> ${esc(data.ayar.sehir)} · ${ad}${d ? ` · ${Math.round(d.temperature_2m_min[0])}°/${Math.round(d.temperature_2m_max[0])}°` : ""}${tavsiye ? `<br><span class="small muted">${tavsiye}</span>` : ""}${yarinYagmur && turOf(addDays(today(), 1)) === "nobet" ? `<br><span class="small" style="color:var(--nobet)">Yarın nöbet günü yağmur var: şemsiyeyi çantana koy.</span>` : ""}</span></div>`;
}
const HAVA_IC = {
  gunes: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  bulut: '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.5A3.3 3.3 0 0 0 7 18z"/></svg>',
  yagmur: '<svg viewBox="0 0 24 24"><path d="M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.5A3.3 3.3 0 0 0 7 15zM9 18l-1 3M13 18l-1 3M17 18l-1 3"/></svg>',
  kar: '<svg viewBox="0 0 24 24"><path d="M7 14h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.5A3.3 3.3 0 0 0 7 14zM9 18h.01M12 20h.01M15 18h.01"/></svg>'
};

/* Kitap bilgisi (Open Library) */
let kitapSonuc = null;
ACT.kitapAra = async () => {
  const q = val("kAd"); if(q.length < 2) return say("kMsg", "err", "Önce kitabın adını yaz.");
  if(data.ayar.kitapNet === false) return say("kMsg", "err", "Kitap bilgisi bağlantısı kapalı.");
  say("kMsg", "", "Aranıyor…");
  try {
    const r = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q + (val("kYazar") ? " " + val("kYazar") : ""))}&limit=6&fields=title,author_name,number_of_pages_median,cover_i`, { referrerPolicy: "no-referrer", credentials: "omit" });
    if(!r.ok) throw 0; const j = await r.json(); kitapSonuc = (j.docs || []).slice(0, 6);
    if(!kitapSonuc.length){ say("kMsg", "err", "Bulunamadı. Bilgileri elle girebilirsin."); return; }
    say("kMsg", "", "");
    $("kSonuc").innerHTML = kitapSonuc.map((b, i) => `<button class="booksel" type="button" data-act="kitapSec" data-i="${i}">${b.cover_i ? `<img src="https://covers.openlibrary.org/b/id/${b.cover_i}-S.jpg" alt="" loading="lazy">` : '<span class="nocover"></span>'}<span class="grow"><b>${esc(b.title)}</b><br><span class="small muted">${esc((b.author_name || []).slice(0, 2).join(", "))}${b.number_of_pages_median ? ` · ${b.number_of_pages_median} sayfa` : ""}</span></span></button>`).join("");
  } catch(e){ say("kMsg", "err", "İnternete ulaşılamadı. Bilgileri elle girebilirsin."); }
};
ACT.kitapSec = (b) => { const k = kitapSonuc[+b.dataset.i]; $("kAd").value = k.title; $("kYazar").value = (k.author_name || [])[0] || ""; if(k.number_of_pages_median) $("kToplam").value = k.number_of_pages_median; $("kSonuc").dataset.kapak = k.cover_i || ""; $("kSonuc").innerHTML = '<p class="small" style="color:var(--ok)">Bilgiler dolduruldu. "Okumaya başla"ya bas.</p>'; };

/* Bizim yılımız */
P.yil = { t: "Bizim yılımız", parent: "menu", tab: "menu", r: () => {
  const bit = today(), bas = addDays(bit, -364), ic = (d) => d >= bas && d <= bit;
  const kitap = data.kitap.biten.filter((b) => ic(b.tarih)), sayfa = Object.keys(data.kitap.okuma).filter(ic).reduce((a, d) => a + data.kitap.okuma[d], 0);
  const gunler = Object.keys(data.gunluk).filter(ic), sukur = gunler.reduce((a, d) => a + (data.gunluk[d].sukur || []).filter(Boolean).length, 0), su = gunler.reduce((a, d) => a + (data.gunluk[d].su || 0), 0);
  const ruh = {}; gunler.forEach((d) => { const r = data.gunluk[d].ruh; if(r) ruh[r] = (ruh[r] || 0) + 1; }); const enRuh = Object.entries(ruh).sort((a, b) => b[1] - a[1])[0];
  const orgu = data.orgu.projeler.filter((p) => p.bitti).length, birlikte = data.birlikte.filter((x) => x.yapildi).length;
  const nobet = Object.keys(data.takvim).filter((d) => ic(d) && VARDIYA[data.takvim[d]] && VARDIYA[data.takvim[d]].tip === "n").length, egzN = Object.keys(data.egzersiz || {}).filter(ic).reduce((a, d) => a + data.egzersiz[d], 0);
  const sevilen = Object.entries(data.tarifNot).filter(([, n]) => n.sb || n.puan >= 4).map(([id]) => tarifBul(id)).filter(Boolean).slice(0, 6);
  const filmN = Object.values(filmVeri().liste).filter((k) => k.d === "izlendi" && ic(k.t || "")).length;
  const sik = Object.values(data.sik.yapildi).reduce((a, b) => a + b, 0), favNot = data.notDurum.fav.filter(ic).sort().reverse()[0];
  const kutu = (n, l) => `<div class="card stat"><b>${n}</b><span>${l}</span></div>`;
  const kapanis = data.kisisel && data.kisisel.ozel && data.kisisel.ozel["05-10"];
  return `<div class="hello"><span class="date">${esc(trShort(bas))} – ${esc(trShort(bit))}</span><h1>Bir yıl,<br><em>birlikte</em></h1><p class="sub">Geçen bir yılda biriktirdiğin küçük güzellikler.</p></div>
  <div class="grid3">${kutu(kitap.length, "kitap bitti")}${kutu(filmN, "film izlendi")}${kutu(sayfa, "sayfa okundu")}${kutu(sukur, "şükür yazıldı")}${kutu(orgu, "örgü bitti")}${kutu(birlikte, "birlikte yapıldı")}${kutu(egzN, "egzersiz")}${kutu(nobet, "nöbet")}${kutu(su, "bardak su")}${kutu(sik, "sıkıntı savuşturuldu")}</div>
  ${enRuh ? `<div class="card"><p class="small">En sık hissettiğin: <b>${esc((RUH_HALLERI.find((r) => r[0] === enRuh[0]) || [, ""])[1])}</b> (${enRuh[1]} gün)</p></div>` : ""}
  ${sevilen.length ? `<div class="card"><h2>Bu yılın lezzetleri</h2><div class="chips">${sevilen.map((t) => `<button class="chip" type="button" data-act="go" data-p="tarif" data-arg="${t.id}">${esc(t.ad)}</button>`).join("")}</div></div>` : ""}
  ${kitap.length ? `<div class="card"><h2>Okunan kitaplar</h2>${kitap.map((b) => `<p class="small">• ${esc(b.ad)}${b.yazar ? ` <span class="muted">· ${esc(b.yazar)}</span>` : ""}</p>`).join("")}</div>` : ""}
  ${favNot && data.notDurum.gecmis[favNot] ? `<div class="notecard"><span class="body"><span class="k">En sevdiğin notlardan</span><span class="q">${esc(data.notDurum.gecmis[favNot].t)}</span></span>${illusSvg("kitap")}</div>` : ""}
  ${kapanis ? `<div class="letter" style="margin-top:6px"><div class="date">10 Mayıs</div><div class="text">${esc(kapanis)}</div><div class="sign">— ${esc(data.kisisel.imza || "")}</div></div>` : ""}`;
} };


/* ---------- Fotoğraf albümü (en fazla 100, şifreli) ---------- */
const ALBUM_MAX = 100;
let albumUrl = null;
const tumFotoIdleri = () => (data.fotoId ? [data.fotoId] : []).concat((data.album || []).flatMap((a) => [a.id, a.id + "_k"]), Object.values(data.listeler || {}).flat().flatMap((x) => x.tur === "pdf" ? [x.id] : [x.id, x.id + "_k"]));
async function fotoCoz(id){ const r = await fotoGet(id); if(!r) return null; return URL.createObjectURL(new Blob([await decBytes(key, r.iv, r.ct)], { type: "image/jpeg" })); }
async function albumKapak(){
  const A = data.album || []; if(!A.length){ albumUrl = null; return; }
  const ids = A.map((a) => a.id), s = data.albumSira = data.albumSira || { deste: [], ptr: 0 };
  if(!s.deste.length || s.ptr >= s.deste.length || s.deste.some((x) => !ids.includes(x)) || s.deste.length !== ids.length){ s.deste = shuffle(ids); s.ptr = 0; if(ids.length > 1 && s.deste[0] === data.albumSon) s.deste.push(s.deste.shift()); }
  const id = s.deste[s.ptr++]; data.albumSon = id; save();
  try { albumUrl && URL.revokeObjectURL(albumUrl); albumUrl = await fotoCoz(id + "_k"); if(cur.name === "bugun" && !onNoteScreen) rerender(); } catch(e){ albumUrl = null; }
}
P.album = { t: "Fotoğraf albümü", parent: "menu", tab: "menu", r: () => {
  const A = data.album || [];
  return `<div class="card tint"><p class="small">Buraya eklediğin fotoğraflardan biri, uygulamayı her açışında Bugün ekranının sağ üst köşesinde görünür. Her açılışta farklı bir fotoğraf gelir, hepsi gösterilmeden tekrar etmez. Fotoğraflar şifreli saklanır, konum bilgileri silinir.</p></div>
  <div class="row between"><h2>${A.length} / ${ALBUM_MAX}</h2>${A.length < ALBUM_MAX ? `<button class="btn" type="button" data-act="albumSec">${IC.plus}Fotoğraf ekle</button>` : ""}</div>
  <input type="file" id="albumIn" accept="image/*" multiple hidden data-chg="albumEkle"><p class="msg" id="albumMsg"></p>
  <div class="albumgrid" id="albumGrid">${A.map((a, i) => `<button type="button" class="athumb" data-act="albumAc" data-i="${i}" data-id="${a.id}"><span class="yuk"></span></button>`).join("") || '<div class="empty" style="grid-column:1/-1">Albüm boş. Bir seferde birden fazla fotoğraf seçebilirsin.</div>'}</div>`;
}, after: () => albumKucukler() };
let albumKucukUrl = {};
async function albumKucukler(){
  for(const el of document.querySelectorAll(".athumb")){
    const id = el.dataset.id; try { if(!albumKucukUrl[id]) albumKucukUrl[id] = await fotoCoz(id + "_k"); if(el.isConnected && albumKucukUrl[id]) el.style.backgroundImage = `url("${albumKucukUrl[id]}")`; } catch(e){}
  }
}
ACT.albumSec = () => $("albumIn").click();
ACT.albumEkle = async (el) => {
  const A = data.album = data.album || [], files = [...el.files].slice(0, ALBUM_MAX - A.length); if(!files.length) return;
  let n = 0;
  for(const f of files){
    say("albumMsg", "", `Ekleniyor… ${n + 1} / ${files.length}`);
    try { const buyuk = await processImage(f, 1200), kucuk = await processImage(f, 360), id = uid("al");
      await fotoPut(id, await encBytes(key, await buyuk.arrayBuffer())); await fotoPut(id + "_k", await encBytes(key, await kucuk.arrayBuffer()));
      A.push({ id, t: today() }); n++; } catch(e){}
  }
  await save(); say("albumMsg", "ok", `${n} fotoğraf eklendi.`); if(!albumUrl) albumKapak(); rerender();
};
let albumI = 0, albumBuyukUrl = null;
ACT.albumAc = async (b) => {
  const A = data.album || []; if(!A.length) return go("album");
  albumI = b.dataset.i !== undefined ? +b.dataset.i : Math.max(0, A.findIndex((a) => a.id === data.albumSon));
  await albumCiz();
};
async function albumCiz(){
  const A = data.album, a = A[albumI];
  $("overlay").innerHTML = `<div class="viewer2"><div class="row between"><span class="eyebrow" style="color:#fff">${albumI + 1} / ${A.length} · ${esc(trShort(a.t))}</span><button class="btn small" type="button" data-act="albumKapat">Kapat</button></div>
    <div class="vimg" id="vimg"><span class="yuk"></span></div>
    <div class="grid3"><button class="btn soft" type="button" data-act="albumGez" data-d="-1">‹ Önceki</button><button class="btn danger" type="button" data-act="albumSil" data-id="${a.id}">Sil</button><button class="btn soft" type="button" data-act="albumGez" data-d="1">Sonraki ›</button></div></div>`;
  try { albumBuyukUrl && URL.revokeObjectURL(albumBuyukUrl); albumBuyukUrl = await fotoCoz(a.id); const v = $("vimg"); if(v) v.innerHTML = `<img src="${albumBuyukUrl}" alt="">`; } catch(e){}
  const v = $("vimg"); let x0 = null;
  if(v){ v.addEventListener("pointerdown", (e) => { x0 = e.clientX; }); v.addEventListener("pointerup", (e) => { if(x0 !== null && Math.abs(e.clientX - x0) > 50) ACT.albumGez({ dataset: { d: e.clientX < x0 ? 1 : -1 } }); x0 = null; }); }
}
ACT.albumGez = (b) => { const L = data.album.length; albumI = (albumI + +b.dataset.d + L) % L; albumCiz(); };
ACT.albumKapat = () => { $("overlay").innerHTML = ""; albumBuyukUrl && URL.revokeObjectURL(albumBuyukUrl); albumBuyukUrl = null; if(cur.name === "album") rerender(); };
ACT.albumSil = (b) => confirmTwice(b, "Emin misin?", async () => {
  const id = b.dataset.id; await fotoDel(id).catch(() => {}); await fotoDel(id + "_k").catch(() => {});
  data.album = data.album.filter((a) => a.id !== id); delete albumKucukUrl[id]; await save();
  if(data.albumSon === id){ albumUrl && URL.revokeObjectURL(albumUrl); albumUrl = null; albumKapak(); }
  if(!data.album.length) return ACT.albumKapat(); albumI = Math.min(albumI, data.album.length - 1); albumCiz();
});

/* ---------- 15. GİZLİLİK PERDESİ VE OTOMATİK KİLİT ---------- */
function onHide(){ if(data){ $("curtain").hidden = false; hiddenAt = Date.now(); if(data.ayar.otoKilit === 0) lock(); } }
document.addEventListener("visibilitychange", () => {
  if(document.hidden) return onHide(); applyTheme(); if(!data) return;
  const lim = (data.ayar.otoKilit ?? 60) * 1000;
  if(Date.now() - hiddenAt > lim) lock(); else { $("curtain").hidden = true; havaGetir(); if(cur.name === "bugun" && !onNoteScreen) rerender(); }
});
window.addEventListener("pagehide", onHide);
// Yakınlaştırmayı kapat (uygulama gibi davransın)
["gesturestart", "gesturechange", "gestureend"].forEach((ev) => document.addEventListener(ev, (e) => e.preventDefault(), { passive: false }));

/* ---------- 16. BAŞLATMA ---------- */
(function init(){
  applyTheme();
  if(!window.crypto || !crypto.subtle || !window.indexedDB){ document.body.textContent = "Bu uygulama yalnızca güvenli (https) bağlantıda ve güncel bir tarayıcıda çalışır."; return; }
  showLock();
  if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

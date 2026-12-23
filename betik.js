const kartlar = document.querySelector("#kartlar");
const durum = document.querySelector("#durum");
const arama = document.querySelector("#arama");
const haftaButonlari = document.querySelectorAll(".hafta-filtreleri button");
let kavramlar = [];
let hafta = "tumu";
function kartlariGoster(kavramListesi) {
    kartlar.replaceChildren();
  if (kavramListesi.length === 0) {
        durum.textContent = "Aramanıza uygun kavram yok.";
        return;
    }
    durum.textContent = kavramListesi.length + " kavram gösteriliyor";
    kavramListesi.forEach(kavram => {
        const kart = document.createElement("article"); kart.className = "kart";
        const baslik = document.createElement("h3");baslik.textContent = kavram.terim;
        const ingilizce = document.createElement("p");ingilizce.textContent = kavram.ingilizce;
        const tanim = document.createElement("p");tanim.textContent = kavram.tanim;
        const ornek = document.createElement("p");ornek.textContent = "Örnek: " + kavram.ornek;
        const haftaBilgisi = document.createElement("small");haftaBilgisi.textContent = "Hafta " + kavram.hafta;
        kart.append(baslik, ingilizce, tanim, ornek, haftaBilgisi); kartlar.append(kart);
    });
}
const btn = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');

if (saved === 'dark') {
  document.body.classList.add('dark-theme');
  btn.setAttribute('aria-pressed', 'true');
  btn.textContent = 'Açık Tema';
}

btn.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  btn.setAttribute('aria-pressed', String(isDark));
  btn.textContent = isDark ? 'Açık Tema' : 'Koyu Tema';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
function filtrele() {
    const aranan = arama.value.toLocaleLowerCase("tr").trim();
    const bulunanlar = kavramlar.filter(kavram => {
        const metin = (
            kavram.terim + " " +
            kavram.tanim + " " +
            kavram.ingilizce + " " +
            kavram.ornek
        ).toLocaleLowerCase("tr");
        return metin.includes(aranan) &&
            (hafta === "tumu" || kavram.hafta == hafta);
    });
    kartlariGoster(bulunanlar);
}
async function yukle() {
    durum.textContent = "Kavramlar yükleniyor...";
    durum.className = "durum";

    try {
        const cevap = await fetch("kavramlar.json");
      if (!cevap.ok) {
            throw new Error("Dosya yüklenemedi.");
        }
        kavramlar = await cevap.json();
        filtrele();
    } catch (hata) {
        durum.textContent = "Kavramlar yüklenirken hata oluştu.";
        durum.className = "durum hata";
    }}
arama.addEventListener("input", filtrele);
haftaButonlari.forEach(buton => {
    buton.addEventListener("click", () => {
        haftaButonlari.forEach(b => b.classList.remove("secili"));
        buton.classList.add("secili");
        hafta = buton.dataset.hafta || buton.textContent.match(/\d+/)?.[0] || "tumu";
        filtrele();
    });
});
yukle();

"use strict";

(function () {

// Her soru: resim, 4 şık ve doğru cevap
const sorular = [
    { resim: "test1.jpeg",  secenekler: [21, 74, 71, 24], dogru: 74 },
    { resim: "test2.jpeg",  secenekler: [3, 5, 8, 6],     dogru: 5 },
    { resim: "test3.jpeg",  secenekler: [25, 56, 26, 29], dogru: 26 },
    { resim: "test4.jpeg",  secenekler: [1, 2, 7, 9],     dogru: 7 },
    { resim: "test5.jpeg",  secenekler: [38, 55, 33, 35], dogru: 35 },
    { resim: "test6.jpeg",  secenekler: [18, 16, 15, 10], dogru: 16 },
    { resim: "test7.jpeg",  secenekler: [5, 7, 2, 9],     dogru: 2 },
    { resim: "test8.jpeg",  secenekler: [8, 5, 9, 6],     dogru: 6 },
    { resim: "test9.jpeg",  secenekler: [12, 47, 42, 4],  dogru: 42 },
    { resim: "test10.jpeg", secenekler: [5, 8, 3, 6],     dogru: 3 }
];

let soruNo = 0;
let cevaplar = new Array(sorular.length).fill(null);

const resim = document.getElementById("soru-resim");
const sayac = document.getElementById("soru-sayac");
const baslik = document.getElementById("soru-baslik");
const secenekAlani = document.getElementById("secenekler");
const gezinme = document.getElementById("gezinme");
const oncekiButonu = document.getElementById("onceki-butonu");
const sonrakiButonu = document.getElementById("sonraki-butonu");
const sonuc = document.getElementById("test-sonuc");
const tekrarButonu = document.getElementById("tekrar-butonu");

// Yanlış şıklardan birini çıkarır, yerine "Hiçbir şey" ekler
function secenekleriHazirla(soru) {
    const liste = soru.secenekler.slice();

    for (let i = liste.length - 1; i >= 0; i--) {
        if (liste[i] !== soru.dogru) {
            liste.splice(i, 1);
            break;
        }
    }

    liste.push("yok");
    return liste;
}

function soruGoster() {
    const soru = sorular[soruNo];
    const secenekler = secenekleriHazirla(soru);

    resim.src = "assets/images/" + soru.resim;
    sayac.textContent = "Soru " + (soruNo + 1) + " / " + sorular.length;
    secenekAlani.innerHTML = "";

    for (let i = 0; i < secenekler.length; i++) {
        const deger = String(secenekler[i]);
        const buton = document.createElement("button");
        buton.type = "button";
        buton.classList.add("secenek-butonu");
        buton.textContent = deger === "yok" ? "Hiçbir şey" : deger;
        buton.dataset.deger = deger;

        if (cevaplar[soruNo] === deger) {
            buton.classList.add("secili");
        }

        secenekAlani.appendChild(buton);
    }

    oncekiButonu.disabled = soruNo === 0;
    sonrakiButonu.disabled = cevaplar[soruNo] === null;
    sonrakiButonu.textContent = soruNo === sorular.length - 1 ? "Bitir" : "Sonraki";
}

// Test bitince sonucu ortak geçmişe ekle (gecmis.js)
function sonucuKaydet() {
    Gecmis.ekle("Renk", puan, sorular.length);
}

let puan = 0;

function testiBitir() {
    puan = 0;

    for (let i = 0; i < sorular.length; i++) {
        if (Number(cevaplar[i]) === sorular[i].dogru) {
            puan++;
        }
    }

    let mesaj = "Test bitti! Puanınız: " + puan + " / " + sorular.length;

    if (puan >= 8) {
        mesaj += " ✓ Renk görmeniz normal görünüyor.";
        sonuc.className = "mesaj basari";
    } else if (puan >= 5) {
        mesaj += " ✗ Hafif renk algı sorunu olabilir.";
        sonuc.className = "mesaj hata";
    } else {
        mesaj += " ✗ Bir göz doktoruna danışmanız önerilir.";
        sonuc.className = "mesaj hata";
    }

    // Sadece sonuç yazısı ve tekrar butonu kalsın
    sayac.classList.add("gizli");
    baslik.classList.add("gizli");
    resim.classList.add("gizli");
    secenekAlani.classList.add("gizli");
    gezinme.classList.add("gizli");

    sonuc.textContent = mesaj;
    tekrarButonu.classList.remove("gizli");
    sonucuKaydet();
}

// Şık seçimi (tek dinleyici)
secenekAlani.addEventListener("click", function (event) {
    if (!event.target.classList.contains("secenek-butonu")) {
        return;
    }

    cevaplar[soruNo] = event.target.dataset.deger;
    soruGoster();
});

// Önceki
oncekiButonu.addEventListener("click", function () {
    if (soruNo > 0) {
        soruNo--;
        soruGoster();
    }
});

// Sonraki / Bitir
sonrakiButonu.addEventListener("click", function () {
    if (cevaplar[soruNo] === null) {
        return;
    }

    if (soruNo < sorular.length - 1) {
        soruNo++;
        soruGoster();
    } else {
        testiBitir();
    }
});

// Testi tekrarla
tekrarButonu.addEventListener("click", function () {
    soruNo = 0;
    puan = 0;
    cevaplar = new Array(sorular.length).fill(null);

    sonuc.textContent = "";
    sonuc.className = "mesaj";

    sayac.classList.remove("gizli");
    baslik.classList.remove("gizli");
    resim.classList.remove("gizli");
    secenekAlani.classList.remove("gizli");
    gezinme.classList.remove("gizli");
    tekrarButonu.classList.add("gizli");

    soruGoster();
});

soruGoster();

})();
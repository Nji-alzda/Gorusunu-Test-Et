"use strict";
const correctNumber = 12;

// localStorage anahtarları
const GERIBILDIRIM_KEY = 'geriBildirimListesi';
const BLUR_KEY = 'bulaniklikTercihi';

document.addEventListener("DOMContentLoaded", function () {

    try {
        blurTest();
        colorTest();
        feedbackForm();

        console.log("Sayfa hazır.");

    } catch (error) {
        console.log("Hata:", error);
    }

});

function calculateBlur(value) {

    // Parametre kontrolü
    if (typeof value !== "number" || isNaN(value) || value < 0 || value > 100) {
        throw new Error("Geçersiz bulanıklık değeri");
    }

    return (value / 100) * 10;
}

function blurTest() {

    const blurRange = document.getElementById("blur-range");
    const blurPhoto = document.getElementById("blur-photo");
    const blurValue = document.getElementById("blur-value");

    if (!blurRange || !blurPhoto || !blurValue) {
        return;
    }

    // Bulanıklığı görsele uygula
    function bulaniklikUygula(value) {
        const blurAmount = calculateBlur(value);
        blurPhoto.style.filter = `blur(${blurAmount}px)`;
        blurValue.textContent = value + "%";
    }

    // Kayıtlı bulanıklık tercihini oku (yoksa olduğu gibi bırak)
    const kayitliDeger = localStorage.getItem(BLUR_KEY);
    if (kayitliDeger !== null) {
        const sayi = Number(kayitliDeger);
        if (!isNaN(sayi) && sayi >= 0 && sayi <= 100) {
            blurRange.value = sayi;
            bulaniklikUygula(sayi);
        }
    }

    blurRange.addEventListener("input", function () {

        try {
            const value = Number(blurRange.value);
            const blurAmount = calculateBlur(value);

            blurPhoto.style.filter = `blur(${blurAmount}px)`;
            blurValue.textContent = value + "%";

            // Son tercihi kaydet
            localStorage.setItem(BLUR_KEY, value);

        } catch (error) {
            alert("Bulanıklık uygulanamadı: " + error.message);
        }
    });

}

// Renk körlüğü testi
function colorTest() {

    const startButton = document.querySelector(".test-button");
    const mesajAlani = document.querySelector("#test-mesaj");

    if (!startButton || !mesajAlani) {
        return;
    }

    // "Teste Başla" butonuna tıklanınca
    startButton.addEventListener("click", function (event) {
        event.preventDefault();

        const answer = prompt("Resimde hangi sayıyı görüyorsunuz? ");

        // kullanıcı iptal ettiyse veya boş bıraktıysa
        if (answer === null || answer.trim() === "") {
            return;
        }

        // Sayıya sadece bir kez çevir
        const sayi = Number(answer.trim());

        mesajAlani.textContent = getTestResult(sayi);
        mesajAlani.classList.remove("hata", "basari");
        mesajAlani.classList.add(sayi === correctNumber ? "basari" : "hata");
    });

}

// Sonuç metni: renge ek olarak ✓ / ✗ simgesi de var (renk körü kullanıcılar için)
function getTestResult(number) {
    let sonuc;

    if (isNaN(number)) {
        sonuc = "✗ Lütfen sadece sayı giriniz.";
    } else if (number === correctNumber) {
        sonuc = "✓ Tebrikler, doğru cevap!";
    } else {
        sonuc = "✗ Cevap yanlış.";
    }

    return sonuc;
}

// Öneri ve şikayet formu
function feedbackForm() {
    let form = document.querySelector("#feedback-form form");
    let sonucDiv = document.getElementById("form-mesaj");
    let liste = document.getElementById("geri-bildirim-listesi");

    if (!form || !sonucDiv || !liste) {
        return;
    }

    let adGiris = document.getElementById("name");
    let emailGiris = document.getElementById("email");
    let telefonGiris = document.getElementById("phone");
    let mesajGiris = document.getElementById("mesaj");

    // RegExp desenleri
    let adPattern = /^[A-Za-zçÇğĞıİöÖşŞüÜ ]{2,}$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let telefonPattern = /^05\d{9}$/;

    // localStorage'dan kayıtları oku (boşsa boş dizi döndür)
    function kayitlariOku() {
        const kayitString = localStorage.getItem(GERIBILDIRIM_KEY);
        if (kayitString) {
            try {
                const kayitlar = JSON.parse(kayitString);
                return Array.isArray(kayitlar) ? kayitlar : [];
            } catch (error) {
                console.log("Kayıtlar okunamadı:", error);
                return [];
            }
        }
        return [];
    }

    // Kayıtları localStorage'a yaz
    function kayitlariKaydet(kayitlar) {
        localStorage.setItem(GERIBILDIRIM_KEY, JSON.stringify(kayitlar));
    }

    // Tek bir kaydı ekrana kart olarak ekle
    function kartOlustur(kayit) {
        let li = document.createElement("li");
        li.classList.add("kart");
        li.dataset.id = kayit.id;

        let metin = document.createElement("span");
        metin.textContent = kayit.ad + ": " + kayit.mesaj;

        let silButonu = document.createElement("button");
        silButonu.type = "button";
        silButonu.classList.add("sil-butonu");
        silButonu.textContent = "Sil";

        li.appendChild(metin);
        li.appendChild(silButonu);
        liste.appendChild(li);
    }

    // Sayfa açılınca kayıtlı olanları listele
    function listeyiCiz() {
        liste.innerHTML = "";
        let kayitlar = kayitlariOku();
        for (let i = 0; i < kayitlar.length; i++) {
            kartOlustur(kayitlar[i]);
        }
    }

    listeyiCiz();

    // Mesajı sayfada göster (✓ / ✗ simgesiyle)
    function sonucGoster(metin, basarili) {
        sonucDiv.textContent = (basarili ? "✓ " : "✗ ") + metin;
        sonucDiv.classList.remove("hata", "basari");

        if (basarili) {
            sonucDiv.classList.add("basari");
        } else {
            sonucDiv.classList.add("hata");
        }
    }

    // Alanları kontrol et, hata varsa mesajını döndür
    function dogrula() {
        let ad = adGiris.value.trim();
        let email = emailGiris.value.trim();
        let telefon = telefonGiris.value.trim();
        let mesaj = mesajGiris.value.trim();
        let hata = "";

        // Kırmızı kenarlıkları temizle
        adGiris.classList.remove("gecersiz");
        emailGiris.classList.remove("gecersiz");
        telefonGiris.classList.remove("gecersiz");
        mesajGiris.classList.remove("gecersiz");

        if (ad === "" || email === "" || telefon === "" || mesaj === "") {
            hata = "Lütfen tüm alanları doldurun.";

            if (ad === "") { adGiris.classList.add("gecersiz"); }
            if (email === "") { emailGiris.classList.add("gecersiz"); }
            if (telefon === "") { telefonGiris.classList.add("gecersiz"); }
            if (mesaj === "") { mesajGiris.classList.add("gecersiz"); }

        } else if (!adPattern.test(ad)) {
            hata = "Ad soyad en az 2 harf olmalı ve rakam içermemeli.";
            adGiris.classList.add("gecersiz");
        } else if (!emailPattern.test(email)) {
            hata = "Lütfen geçerli bir e-posta giriniz.";
            emailGiris.classList.add("gecersiz");
        } else if (!telefonPattern.test(telefon)) {
            hata = "Telefon 05 ile başlamalı ve 11 haneli olmalı.";
            telefonGiris.classList.add("gecersiz");
        } else if (mesaj.length < 10) {
            hata = "Mesaj en az 10 karakter olmalı.";
            mesajGiris.classList.add("gecersiz");
        }

        return hata;
    }

    // Form gönderme
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        try {
            let hata = dogrula();

            if (hata !== "") {
                sonucGoster(hata, false);
                return;
            }

            // Yeni kayıt: önce localStorage, sonra ekran
            let yeniKayit = {
                id: Date.now(),
                ad: adGiris.value.trim(),
                email: emailGiris.value.trim(),
                telefon: telefonGiris.value.trim(),
                mesaj: mesajGiris.value.trim(),
                tarih: new Date().toLocaleString("tr-TR")
            };

            let kayitlar = kayitlariOku();
            kayitlar.push(yeniKayit);
            kayitlariKaydet(kayitlar);
            kartOlustur(yeniKayit);

            form.reset();
            sonucGoster("Geri bildiriminiz eklendi.", true);
        } catch (error) {
            console.log("Form hatası:", error);
            sonucGoster("Bir hata oluştu, lütfen tekrar deneyin.", false);
        }
    });

    // Sil butonları: tek dinleyici (event delegation)
    liste.addEventListener("click", function (event) {
        if (event.target.classList.contains("sil-butonu")) {
            let kart = event.target.parentElement;
            let id = Number(kart.dataset.id);

            let kayitlar = kayitlariOku();
            let yeniKayitlar = kayitlar.filter(function (k) {
                return k.id !== id;
            });
            kayitlariKaydet(yeniKayitlar);

            kart.remove();
            sonucGoster("Kayıt başarıyla silindi.", true);
        }
    });

    // Klavye/yapıştırma olayı: yazarken e-posta kontrolü
    // (keyup yerine input: fareyle yapıştırmayı da yakalar)
    emailGiris.addEventListener("input", function () {
        let email = emailGiris.value.trim();

        if (email === "" || emailPattern.test(email)) {
            emailGiris.classList.remove("gecersiz");
        } else {
            emailGiris.classList.add("gecersiz");
        }
    });

    // Temizle butonu
    form.addEventListener("reset", function () {
        let alanlar = [adGiris, emailGiris, telefonGiris, mesajGiris];

        for (let i = 0; i < alanlar.length; i++) {
            alanlar[i].classList.remove("gecersiz");
        }

        sonucDiv.textContent = "";
        sonucDiv.classList.remove("hata", "basari");
    });
}
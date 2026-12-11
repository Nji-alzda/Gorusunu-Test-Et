"use strict";
const correctNumber = 12;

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


    blurRange.addEventListener("input", function () {

        try {
            const value = Number(blurRange.value);
            const blurAmount = calculateBlur(value);

            blurPhoto.style.filter = `blur(${blurAmount}px)`;
            blurValue.textContent = value + "%";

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

        //kullanıcı iptal ettiyse veya boş bıraktıysa
        if (answer === null || answer.trim() === "") {
            return;
        }

        mesajAlani.textContent = getTestResult(Number(answer.trim()));
        mesajAlani.classList.remove("hata", "basari");
        mesajAlani.classList.add(Number(answer.trim()) === correctNumber ? "basari" : "hata");
    });

}
function getTestResult(number) {
    let sonuc;

    if (isNaN(number)) {
        sonuc = "Lütfen sadece sayı giriniz.";
    } else if (number === correctNumber) {
        sonuc = "Tebrikler, doğru cevap!";
    } else {
        sonuc = "Cevap yanlış.";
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
    let adPattern = /^[A-Za-zÇĞİÖŞÜçğıöşü ]{2,}$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let telefonPattern = /^05\d{9}$/;

    // Mesajı sayfada göster
    function sonucGoster(metin, basarili) {
        sonucDiv.textContent = metin;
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
        } else if (mesaj.length < 10 || mesaj.toLowerCase().includes("http")) {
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

            // Yeni kart oluştur
            let li = document.createElement("li");
            li.classList.add("kart");

            let metin = document.createElement("span");
            metin.textContent = adGiris.value.trim() + ": " + mesajGiris.value.trim();

            let silButonu = document.createElement("button");
            silButonu.type = "button";
            silButonu.classList.add("sil-butonu");
            silButonu.textContent = "Sil";

            li.appendChild(metin);
            li.appendChild(silButonu);
            liste.appendChild(li);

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
            event.target.parentElement.remove();
            sonucGoster("Kayıt başarıyla silindi.", true);
        }
    });

    // Klavye olayı: yazarken e-posta kontrolü
    emailGiris.addEventListener("keyup", function () {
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

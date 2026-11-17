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
            alert("Bulanıklık uygulanamadı.");
        }

    });

}
// Renk körlüğü testi
function colorTest() {

    const startButton = document.querySelector(".test-button");

    if (!startButton) {
        return;
    }

    // "Teste Başla" butonuna tıklanınca
    startButton.addEventListener("click", function (event) {

        event.preventDefault();

        const answer = prompt("Resimde hangi sayıyı görüyorsunuz? (Göremiyorsanız 0 yazın)");

        // Kullanıcı iptal ettiyse veya boş bıraktıysa
        if (answer === null || answer.trim() === "") {
            return;
        }

        alert(getTestResult(Number(answer)));

    });

}


// Öneri ve şikayet formu
function feedbackForm() {

    const form = document.querySelector("#feedback-form form");

    if (!form) {
        return;
    }

    const inputs = form.querySelectorAll(
        "input[required], textarea[required]"
    );

    // Form gönderme işlemi
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        try {

            let isValid = true;

            // Gerekli alanları kontrol eder
            for (const input of inputs) {

                if (input.value.trim() === "") {
                    isValid = false;
                    input.style.borderColor = "red";
                } else {
                    input.style.borderColor = "#d6d2ee";
                }

            }

            if (!isValid) {
                alert("Lütfen tüm alanları doldurunuz.");
                return;
            }

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            alert("Formunuz başarıyla gönderildi.");

            form.reset();

        } catch (error) {

            console.log("Form hatası:", error);
            alert("Bir hata oluştu.");

        }

    });


    // Form temizleme işlemi
    form.addEventListener("reset", function () {

        for (const input of inputs) {
            input.style.borderColor = "#d6d2ee";
        }

    });

}
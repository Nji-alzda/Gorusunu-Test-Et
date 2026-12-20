"use strict";

// Harf tablosu testi: her soru tablonun bir satırı
(function () {
    const sorular = [
        { soru: "En üstteki harf hangisi?", secenekler: ["F", "E", "B", "P"], dogru: "E" },
        { soru: "2. satırda hangi harfler var?", secenekler: ["F P", "E P", "F R", "P F"], dogru: "F P" },
        { soru: "3. satırda hangi harfler var?", secenekler: ["T D Z", "I O Z", "T O Z", "T O N"], dogru: "T O Z" },
        { soru: "4. satırda hangi harfler var?", secenekler: ["L P F D", "L P E D", "I P E D", "L R E O"], dogru: "L P E D" },
        { soru: "5. satırda hangi harfler var?", secenekler: ["P E C F D", "P F C E D", "R E G F D", "P E O F D"], dogru: "P E C F D" },
        { soru: "6. satırda hangi harfler var?", secenekler: ["E D F C Z P", "E O F C Z R", "F D E C Z P", "E D F G Z F"], dogru: "E D F C Z P" },
        { soru: "7. satırda hangi harfler var?", secenekler: ["F E L O P Z D", "F E L C P Z D", "P E L O F Z D", "F E I O P Z O"], dogru: "F E L O P Z D" },
        { soru: "8. satırda hangi harfler var?", secenekler: ["D E F P O T E C", "D E F P O T E C".replace("P", "R"), "O E F P D T E C", "D F E P O T C E"], dogru: "D E F P O T E C" },
        { soru: "9. satırda hangi harfler var?", secenekler: ["F E L O P Z D T", "F E L O P Z D P", "F E L O P Z T D", "F E L O Z P D T"], dogru: "F E L O P Z D T" },
        { soru: "10. satırda hangi harfler var?", secenekler: ["F E L O P Z D T", "D E F P O T E C", "F E L O P Z D", "F E L O P Z D T P"], dogru: "F E L O P Z D T" },
        { soru: "11. satırda hangi harfler var?", secenekler: ["F E L O P Z D T P", "F E L O P Z D T", "F E L O P Z D P T", "F E L O P Z T D P"], dogru: "F E L O P Z D T P" },
    ];

    const sayac = document.getElementById("goz-sayac");
    const baslik = document.getElementById("goz-baslik");
    const resim = document.getElementById("goz-resim");
    const secenekAlani = document.getElementById("goz-secenekler");
    const sonuc = document.getElementById("goz-sonuc");
    const tekrarButonu = document.getElementById("goz-tekrar");

    let soruNo = 0;
    let puan = 0;

    function soruGoster() {
        const soru = sorular[soruNo];
        sayac.textContent = "Soru " + (soruNo + 1) + " / " + sorular.length;
        baslik.textContent = soru.soru;
        secenekAlani.innerHTML = "";

        for (let i = 0; i < soru.secenekler.length; i++) {
            const buton = document.createElement("button");
            buton.type = "button";
            buton.classList.add("secenek-butonu");
            buton.textContent = soru.secenekler[i];
            secenekAlani.appendChild(buton);
        }
    }

    function gizle(gizliMi) {
        [sayac, baslik, resim, secenekAlani].forEach(function (eleman) {
            eleman.classList.toggle("gizli", gizliMi);
        });
        tekrarButonu.classList.toggle("gizli", !gizliMi);
    }

    function testiBitir() {
        let mesaj = "Puanınız: " + puan + " / " + sorular.length + ". ";

        if (puan >= 7) {
            mesaj += "✓ Harfleri rahat seçebiliyorsunuz.";
            sonuc.className = "mesaj basari";
        } else {
            mesaj += "✗ Küçük harflerde zorlanmış olabilirsiniz, göz muayenesi önerilir.";
            sonuc.className = "mesaj hata";
        }

        sonuc.textContent = mesaj + " Bu test tanı koymaz.";
        Gecmis.ekle("Harf", puan, sorular.length);
        gizle(true);
    }

    secenekAlani.addEventListener("click", function (event) {
        if (!event.target.classList.contains("secenek-butonu")) {
            return;
        }

        if (event.target.textContent === sorular[soruNo].dogru) {
            puan++;
        }

        soruNo++;

        if (soruNo < sorular.length) {
            soruGoster();
        } else {
            testiBitir();
        }
    });

    tekrarButonu.addEventListener("click", function () {
        soruNo = 0;
        puan = 0;
        sonuc.textContent = "";
        sonuc.className = "mesaj";
        gizle(false);
        soruGoster();
    });

    soruGoster();
})();
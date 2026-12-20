"use strict";

// Test geçmişi: her test kendi alanında, kendi kayıtlarını görür
const Gecmis = (function () {

    const GECMIS_KEY = "renkTestGecmisi";

    // Her test için HTML'deki id'ler
    const alanlar = [
        { tur: "Renk", liste: "renk-gecmis-listesi", bos: "renk-gecmis-bos", temizle: "renk-gecmis-temizle" },
        { tur: "Harf", liste: "harf-gecmis-listesi", bos: "harf-gecmis-bos", temizle: "harf-gecmis-temizle" }
    ];

    // Kayıtları oku (null ya da bozuk veri varsa boş dizi döndür)
    function oku() {
        const kayitString = localStorage.getItem(GECMIS_KEY);
        if (!kayitString) {
            return [];
        }
        try {
            const kayitlar = JSON.parse(kayitString);
            return Array.isArray(kayitlar) ? kayitlar : [];
        } catch (error) {
            console.log("Geçmiş okunamadı:", error);
            return [];
        }
    }

    // Kayıtları localStorage'a yaz
    function yaz(kayitlar) {
        try {
            localStorage.setItem(GECMIS_KEY, JSON.stringify(kayitlar));
        } catch (error) {
            console.log("Geçmiş kaydedilemedi:", error);
        }
    }

    // Eski kayıtlarda tür yoktu, onlar "Renk" sayılır
    function turuBul(kayit) {
        return kayit.tur || "Renk";
    }

    // Bir kaydı localStorage'dan sil
    function kaydiSil(id) {
        yaz(oku().filter(function (k) {
            return k.id !== id;
        }));
        ciz();
    }

    // Tek bir geçmiş alanını çiz (en yeni en üstte)
    function alaniCiz(alan) {
        const liste = document.getElementById(alan.liste);
        const bosMesaj = document.getElementById(alan.bos);
        const temizleBtn = document.getElementById(alan.temizle);

        if (!liste || !bosMesaj || !temizleBtn) {
            return;
        }

        const kayitlar = oku().filter(function (k) {
            return turuBul(k) === alan.tur;
        });

        liste.innerHTML = "";

        if (kayitlar.length === 0) {
            bosMesaj.textContent = "Henüz kayıtlı test yok.";
            temizleBtn.classList.add("gizli");
            return;
        }

        bosMesaj.textContent = "";
        temizleBtn.classList.remove("gizli");

        for (let i = kayitlar.length - 1; i >= 0; i--) {
            const k = kayitlar[i];

            const li = document.createElement("li");
            li.classList.add("kart");

            const metin = document.createElement("span");
            metin.textContent = k.tarih + " - Puan: " + k.puan + " / " + k.toplam;

            const silBtn = document.createElement("button");
            silBtn.type = "button";
            silBtn.classList.add("sil-butonu");
            silBtn.textContent = "Sil";

            // Bu butona basılınca bu kayıt silinir
            silBtn.addEventListener("click", function () {
                kaydiSil(k.id);
            });

            li.appendChild(metin);
            li.appendChild(silBtn);
            liste.appendChild(li);
        }
    }

    // Tüm geçmiş alanlarını çiz
    function ciz() {
        for (let i = 0; i < alanlar.length; i++) {
            alaniCiz(alanlar[i]);
        }
    }

    // Yeni sonuç ekle (tur: "Renk" veya "Harf")
    function ekle(tur, puan, toplam) {
        const kayitlar = oku();
        kayitlar.push({
            id: Date.now(),
            tur: tur,
            puan: puan,
            toplam: toplam,
            tarih: new Date().toLocaleString("tr-TR")
        });
        yaz(kayitlar);
        ciz();
    }

    // "Tümünü Temizle" butonu: sadece o testin kayıtlarını siler
    function temizleBagla(alan) {
        const temizleBtn = document.getElementById(alan.temizle);

        if (!temizleBtn) {
            return;
        }

        temizleBtn.addEventListener("click", function () {
            yaz(oku().filter(function (k) {
                return turuBul(k) !== alan.tur;
            }));
            ciz();
        });
    }

    for (let i = 0; i < alanlar.length; i++) {
        temizleBagla(alanlar[i]);
    }

    ciz();

    return { ekle: ekle, ciz: ciz };

})();
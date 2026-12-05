
function mulaiWebsite() {

    const musik =
    document.getElementById("musikBirthday");

    musik.volume = 0.5;
    musik.play();

    document.getElementById("intro").style.display = "none";
}

function bukaUcapan() {

    const pesan = document.getElementById("pesan");
    const tombol = document.getElementById("tombolSurat");

    pesan.innerHTML = "";

    const ucapan = "Selamat ulang tahun! Semoga panjang umur, sehat selalu, dan semua impianmu tercapai!";

    let i = 0;

    const efekKetik = setInterval(() => {
        pesan.innerHTML += ucapan.charAt(i);
        i++;

        if (i >= ucapan.length) {
        clearInterval(efekKetik);
        }
    }, 60);

    pesan.style.display = "block";
    tombol.style.display = "inline-block";

    buatBalon();
    buatConfetti();
}

function buatBalon() {

    for (let i = 0; i < 40; i++) {

        const balon = document.createElement("div");

        balon.className = "balon";
        balon.innerHTML = "🎈";

        balon.style.left = Math.random() * 95 + "vw";
        balon.style.fontSize =
            (25 + Math.random() * 35) + "px";

        balon.style.animationDelay =
            Math.random() * 2 + "s";

        document.body.appendChild(balon);

        setTimeout(() => {
            balon.remove();
        }, 8000);
    }
}

function buatConfetti() {

    const warna = [
        "#ff4d6d",
        "#ffd166",
        "#06d6a0",
        "#4cc9f0",
        "#b18cff",
        "#ffffff"
    ];

    for (let i = 0; i < 100; i++) {

        const kertas = document.createElement("div");

        kertas.className = "confetti";

        kertas.style.left =
            Math.random() * 100 + "vw";

        kertas.style.width = "10px";
        kertas.style.height = "15px";

        kertas.style.backgroundColor =
            warna[Math.floor(Math.random() * warna.length)];

        kertas.style.animationDelay =
            Math.random() * 2 + "s";

        document.body.appendChild(kertas);

        setTimeout(() => {
            kertas.remove();
        }, 6500);
    }
}

function bukaSurat() {
    const surat = document.getElementById("surat");

    surat.classList.remove("show");

    void surat.offsetWidth;

    surat.classList.add("show");
}

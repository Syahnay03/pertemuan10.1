// Mengambil tombol Register dan Login
const registerBtn = document.querySelector(".signup-btn");
const loginBtn = document.querySelector(".login-btn");

// Mengambil semua tombol (contoh penggunaan querySelectorAll)
const buttons = document.querySelectorAll("button");

// Alert ketika tombol diklik
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        alert("Website Dalam Perbaikan");
    });
});

// Mengambil tulisan tagline yang berwarna orange
const textBerubah = document.querySelector(".kedua-text");

// Daftar genre film
const genre = ["HORROR", "ACTION", "ROMANCE", "COMEDY"];

let index = 0;

// Mengubah tulisan setiap 4 detik
setInterval(function () {
    index++;

    if (index >= genre.length) {
        index = 0;
    }

    textBerubah.textContent = genre[index];
}, 4000);
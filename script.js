
// MENU NAVIGASI MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// TUTUP MENU SETELAH DIKLIK
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// TAHUN OTOMATIS
document.getElementById("year").textContent =
    new Date().getFullYear();

// FORMULIR KONTAK
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent(
        "Pesan dari " + name
    );

    const body = encodeURIComponent(
        "Nama: " + name +
        "\nEmail: " + email +
        "\nPesan: " + message
    );

    // Ganti dengan email asli pemilik website
    const emailTujuan = "emailkamu@example.com";

    window.location.href =
        "mailto:" + emailTujuan +
        "?subject=" + subject +
        "&body=" + body;
});
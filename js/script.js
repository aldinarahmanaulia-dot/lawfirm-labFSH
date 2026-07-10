// ==============================
// HAMBURGER MENU
// ==============================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
});

// Tutup menu saat salah satu menu diklik
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
    });
});

// ==============================
// NAVBAR SHADOW SAAT SCROLL
// ==============================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 40) {
        header.classList.add("scroll");
    } else {
        header.classList.remove("scroll");
    }

});

// ==============================
// FADE ANIMATION
// ==============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:0.2});

document.querySelectorAll(".fade-up").forEach((el)=>{

    observer.observe(el);

});
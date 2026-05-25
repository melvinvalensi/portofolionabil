/* ========================= */
/* FILE : script.js          */
/* ========================= */

// NAVBAR EFFECT
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "#0f172a";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
    } else {
        header.style.background = "rgba(15, 23, 42, 0.8)";
        header.style.boxShadow = "none";
    }
});

// TYPING EFFECT
const texts = [
    "Creative Designer",
    "DKV Teacher",
    "Cinematic Storyteller",
    "Content Creator"
];

let index = 0;
let charIndex = 0;
const typing = document.getElementById("typing");

function typeEffect() {
    if (typing && charIndex < texts[index].length) {
        typing.innerHTML += texts[index].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (typing && charIndex > 0) {
        typing.innerHTML = texts[index].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        index++;
        if (index >= texts.length) {
            index = 0;
        }
        setTimeout(typeEffect, 300);
    }
}

// Menjalankan efek mengetik saat halaman siap
document.addEventListener("DOMContentLoaded", () => {
    if(typing) typeEffect();
});

// SCROLL REVEAL
const reveals = document.querySelectorAll(
    ".hero-text, .hero-image, .about-image, .about-text, .service-card, .skill, .contact-box"
);

function revealOnScroll() {
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        
        if (revealTop < windowHeight - 80) {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
// Panggil sekali di awal untuk memuat elemen yang langsung terlihat
revealOnScroll();

// PARALLAX EFFECT FOR HERO IMAGE
window.addEventListener("scroll", () => {
    const scroll = window.scrollY;
    const heroImg = document.querySelector(".hero-image");
    if(heroImg) {
        heroImg.style.transform = `translateY(${scroll * 0.08}px)`;
    }
});

console.log("Portfolio Loaded 🚀");
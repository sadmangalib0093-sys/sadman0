// script.js
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

function showSlides() {
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000); // 3 সেকেন্ড পর পর স্লাইড পরিবর্তন হবে
}

function playSong() {
    const audio = document.getElementById("audio");
    audio.play();
}

showSlides();

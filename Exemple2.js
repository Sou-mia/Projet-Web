const slider = document.querySelector(".hero-slider");
const track = document.querySelector(".hero-track");
const slides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;
let isScrolling = false;

function changeSlide(index) {

    currentSlide = index;

    track.style.transform =
        `translateX(-${currentSlide * 100}%)`;
}

slider.addEventListener("wheel", function(event) {

    let direction = event.deltaY;

    // Vers le bas
    if (direction > 0 && currentSlide < slides.length - 1) {

        event.preventDefault();

        if (isScrolling) return;

        isScrolling = true;

        changeSlide(currentSlide + 1);

        setTimeout(function() {
            isScrolling = false;
        }, 900);
    }

    // Vers le haut
    else if (direction < 0 && currentSlide > 0) {

        event.preventDefault();

        if (isScrolling) return;

        isScrolling = true;

        changeSlide(currentSlide - 1);

        setTimeout(function() {
            isScrolling = false;
        }, 900);
    }

}, { passive: false });
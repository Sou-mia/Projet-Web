document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hero-slide');
  const sliderContainer = document.getElementById('heroSlider');
  let currentIndex = 0;
  let isScrolling = false;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  }

  // T-dir scroll b la mouse wheel 3la la section
  sliderContainer.addEventListener('wheel', (e) => {
    e.preventDefault(); // Madirotch scroll dyal page normal, 7rka ghir les slides

    if (isScrolling) return;
    isScrolling = true;

    if (e.deltaY > 0) {
      // Scroll l-ta7t (Next slide)
      nextSlide();
    } else {
      // Scroll l-fo9 (Prev slide)
      prevSlide();
    }

    // Delay bach may-t-zrbch l-user f scroll
    setTimeout(() => {
      isScrolling = false;
    }, 800);
  }, { passive: false });
});
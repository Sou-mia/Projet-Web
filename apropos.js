/*1. ANIMATION DES PETALS*/

const petalsContainer = document.getElementById("petals-container");

function createPetal() {

    const petal = document.createElement("span");

    petal.classList.add("petal");

    // Symbole du pétale
    petal.innerHTML = "✿";

    // Position horizontale aléatoire
    petal.style.left = Math.random() * 100 + "vw";

    // Taille aléatoire
    petal.style.fontSize = (10 + Math.random() * 15) + "px";

    // Durée de chute aléatoire
    const duration = 6 + Math.random() * 7;

    petal.style.animationDuration = duration + "s";

    petalsContainer.appendChild(petal);

    // Supprimer le pétale après son animation
    setTimeout(function () {
        petal.remove();
    }, duration * 1000);
}

// Créer un pétale toutes les 500 millisecondes
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(createPetal, 500);
}


/* ==============================
   2. APPARITION AU DEFILEMENT
============================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

// Observer chaque élément
revealElements.forEach(function(element) {
    revealObserver.observe(element);
});



/* ==============================
   3. COMPTEURS ANIMES
============================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;

            const duration = 2000;
            const interval = 20;
            const steps = duration / interval;
            const increment = target / steps;

            const timer = setInterval(function() {

                current += increment;

                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                counter.textContent = Math.floor(current);

            }, interval);

            counterObserver.unobserve(counter);
        }

    });

}, {
    threshold: 0.5
});

// Observer chaque compteur
counters.forEach(function(counter) {
    counterObserver.observe(counter);
});



/* ==============================
   4. MENU HAMBURGER
============================== */

const menuToggle = document.getElementById("menu-toggle");

const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function() {

    navbar.classList.toggle("show");

    const isOpen = navbar.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Fermer le menu après avoir choisi une page
navbar.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* ==============================
   5. ANNEE AUTOMATIQUE
============================== */

document.getElementById("year").textContent =
    new Date().getFullYear();

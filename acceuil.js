const container = document.querySelector(".flowers");

for (let i = 0; i < 30; i++) {

    // Créer une fleur
    const flower = document.createElement("div");

    // Lui donner la classe flower
    flower.classList.add("flower");

    // Position horizontale aléatoire
    flower.style.left = Math.random() * 100 + "vw";

    // Taille aléatoire
    const taille = 15 + Math.random() * 10;
    flower.style.width = taille + "px";
    flower.style.height = taille + "px";

    // Vitesse aléatoire
    flower.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    // Départ aléatoire
    flower.style.animationDelay =
        Math.random() * 5 + "s";

    // Transparence aléatoire
    flower.style.opacity =
        0.5 + Math.random() * 0.5;

    // Ajouter la fleur au conteneur
    container.appendChild(flower);
}
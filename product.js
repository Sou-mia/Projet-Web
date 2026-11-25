
/* 1. Informations de tous les bouquets */

const bouquets = {
    "coeur": {
        nom: "Cœur de Ruban",
        prix: 300,
        image: "Images/3fleur.jpeg",
        description: "Un bouquet romantique pour exprimer vos sentiments."
    },

    "aube-pastel": {
        nom: "Aube Pastel",
        prix: 150,
        image: "Images/4fleur.jpeg",
        description: "Un bouquet doux aux couleurs pastel."
    },

    "jardin": {
        nom: "Jardin Enchanteur",
        prix: 200,
        image: "Images/7fleur.jpeg",
        description: "Un bouquet inspiré par la beauté des jardins."
    },

    "coffret": {
        nom: "Coffret Tendresse",
        prix: 300,
        image: "Images/2fleur.jpeg",
        description: "Un coffret floral élégant pour vos proches."
    },

    "soleil": {
        nom: "Soleil Doré",
        prix: 150,
        image: "Images/15fleur.jpeg",
        description: "Un bouquet lumineux et chaleureux."
    },

    "rose-poudree": {
        nom: "Rose Poudrée",
        prix: 200,
        image: "Images/12fleur.jpeg",
        description: "Un bouquet délicat aux tons poudrés."
    },

    "harmonie": {
        nom: "Harmonie Florale",
        prix: 250,
        image: "Images/8fleur.jpeg",
        description: "Une composition florale pleine d'harmonie."
    },

    "aube-fleuri": {
        nom: "Aube Fleurie",
        prix: 149,
        image: "Images/11fleur.jpeg",
        description: "Un bouquet frais pour illuminer votre journée."
    },

    "passion": {
        nom: "Passion Nocturne",
        prix: 250,
        image: "Images/13fleur.jpeg",
        description: "Un bouquet élégant pour une occasion spéciale."
    },

    "miel": {
        nom: "Rayon de Miel",
        prix: 150,
        image: "Images/14fleur.jpeg",
        description: "Une composition douce et chaleureuse."
    },

    "nuage": {
        nom: "Nuage Rose",
        prix: 200,
        image: "Images/7fleur.jpeg",
        description: "Un bouquet délicat aux nuances de rose."
    },

    "tulipes": {
        nom: "Tulipes de Printemps",
        prix: 300,
        image: "Images/5fleur.jpeg",
        description: "Des tulipes fraîches pour célébrer le printemps."
    },

    "zamioculcas": {
        nom: "Zamioculcas Élégant",
        prix: 180,
        image: "Images/9fleur.jpeg",
        description: "Une plante élégante pour votre intérieur."
    },

    "cactus": {
        nom: "Cactus Fleur Blanc",
        prix: 140,
        image: "Images/10fleur.jpeg",
        description: "Une plante originale et décorative."
    },

    "blanc": {
        nom: "Blanc Céleste",
        prix: 220,
        image: "Images/blache.jpeg",
        description: "Une composition florale aux tons blancs."
    },

    "songe": {
        nom: "Songe Bleu & Rose",
        prix: 260,
        image: "Images/19fleur.jpeg",
        description: "Un bouquet original aux couleurs douces."
    },

    "eclat": {
        nom: "Éclat Poudré",
        prix: 190,
        image: "Images/Bouquet romantique.png",
        description: "Un bouquet romantique et raffiné."
    },

    "sansevieria": {
        nom: "Sansevieria Moderne",
        prix: 160,
        image: "Images/18fleur.jpeg",
        description: "Une plante moderne pour décorer votre espace."
    },

    "pachira": {
        nom: "Pachira Harmonie",
        prix: 240,
        image: "Images/17fleur.jpeg",
        description: "Une plante décorative pleine de charme."
    },

    "velours": {
        nom: "Bouquet Velours",
        prix: 240,
        image: "Images/12fleur.jpeg",
        description: "Un bouquet élégant aux couleurs veloutées."
    }
};


/* 2. Rendre les bouquets cliquables sur l'accueil */

const cartes = document.querySelectorAll(".card1, .card2");

cartes.forEach(function(carte) {

    const id = carte.dataset.id;

    const liens = carte.querySelectorAll("a");

    liens.forEach(function(lien) {
        lien.href = "produit-detail.html?id=" + id;
    });

});


/* 3. Afficher les informations sur la page détail */

const zoneProduit = document.getElementById("detail-produit");

if (zoneProduit) {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("id");

    const bouquet = bouquets[id];

    if (bouquet) {

        zoneProduit.innerHTML = `
            <div class="fiche">

                <img src="${bouquet.image}" alt="${bouquet.nom}">

                <div class="description">

                    <h1>${bouquet.nom}</h1>

                    <p>${bouquet.description}</p>

                    <h2>${bouquet.prix} DH</h2>

                    <button id="ajouter-panier">
                        Ajouter au panier
                    </button>

                </div>

            </div>
        `;

        /* 4. Ajouter le bouquet au panier */

        const bouton = document.getElementById("ajouter-panier");

        bouton.addEventListener("click", function() {

            let panier = JSON.parse(
                localStorage.getItem("panier")
            ) || [];

            panier.push({
                id: id,
                nom: bouquet.nom,
                prix: bouquet.prix,
                image: bouquet.image
            });

            localStorage.setItem(
                "panier",
                JSON.stringify(panier)
            );

            alert("Bouquet ajouté au panier !");

        });

    } else {

        zoneProduit.innerHTML = "<h2>Bouquet introuvable</h2>";

    }

}

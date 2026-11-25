
const occasions = {

    mariage: {
        title: "Bouquets de Mariage",
        description: "Des bouquets élégants pour célébrer votre amour.",

        products: [
            {
                id: "mariage-1",
                name: "Bouquet Romantique",
                price: "350 Dh",
                image: "Images/mariage2.jpeg"
            },

            {
                id: "mariage-2",
                name: "Élégance Blanche",
                price: "400 Dh",
                image: "Images/mariage3.jpeg"
            }
        ]
    },

    anniversaire: {
        title: "Bouquets d'Anniversaire",
        description: "Des fleurs pour rendre votre journée spéciale.",

        products: [
            {
                id: "anniversaire-1",
                name: "Bouquet Joyeux",
                price: "200 Dh",
                image: "Images/birthday3.jpeg"
            }
        ]
    },

    "saint-valentin": {
        title: "Bouquets de Saint-Valentin",
        description: "Exprimez votre amour avec nos bouquets.",

        products: [
            {
                id: "saint-valentin-1",
                name: "Passion Rouge",
                price: "300 Dh",
                image: "Images/cate4.jpeg"
            }
        ]
    }

};


// Récupérer la catégorie dans l'URL
const params = new URLSearchParams(window.location.search);

const type = params.get("type");

const occasion = occasions[type];

const container = document.getElementById("products-container");


// Afficher les bouquets de la catégorie
if (occasion) {

    document.getElementById("occasion-title").textContent =
        occasion.title;

    document.getElementById("occasion-description").textContent =
        occasion.description;


    occasion.products.forEach(function(product) {

        container.innerHTML += `
            <div class="occasion-product-card">

                <a href="produit-detail.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                </a>

                <h3>${product.name}</h3>

                <p>${product.price}</p>

                <a href="produit-detail.html?id=${product.id}">
                    Découvrir
                </a>

            </div>
        `;

    });

} else {

    document.getElementById("occasion-title").textContent =
        "Catégorie introuvable";

    document.getElementById("occasion-description").textContent =
        "Veuillez choisir une catégorie.";

}


document.addEventListener("DOMContentLoaded", function () {
    const categoriesPage = document.getElementById("categories-page");
    const productsPage = document.getElementById("products-page");
    const detailPage = document.getElementById("detail-page");

    const productsContainer = document.getElementById("products-container");

    const occasionTitle = document.getElementById("occasion-title");
    const occasionDescription = document.getElementById("occasion-description");

    const detailImage = document.getElementById("detail-image");
    const detailName = document.getElementById("detail-name");
    const detailPrice = document.getElementById("detail-price");
    const detailDescription = document.getElementById("detail-description");
    const detailCategory = document.getElementById("detail-category");

    const addCartButton = document.getElementById("detail-add-cart");
    const backProducts = document.getElementById("back-products");


    const categories = {

        "mariage": {
            titre: "Bouquets de Mariage",
            description: "Des bouquets élégants pour célébrer votre amour."
        },

        "anniversaire": {
            titre: "Bouquets d'Anniversaire",
            description: "Des fleurs pour rendre votre anniversaire spécial."
        },

        "saint-valentin": {
            titre: "Bouquets Saint-Valentin",
            description: "Exprimez votre amour avec nos bouquets romantiques."
        },

        "fete-des-meres": {
            titre: "Bouquets Fête des Mères",
            description: "Des fleurs pleines de tendresse pour votre maman."
        },

        "remerciement": {
            titre: "Bouquets de Remerciement",
            description: "Exprimez votre gratitude avec élégance."
        },

        "naissance": {
            titre: "Bouquets de Naissance",
            description: "Célébrez l'arrivée d'un nouveau bonheur."
        },

        "felicitations": {
            titre: "Bouquets de Félicitations",
            description: "Partagez votre joie avec de belles fleurs."
        },

        "fetes": {
            titre: "Bouquets de Fêtes",
            description: "Des compositions florales pour vos célébrations."
        }

    };

    let currentProduct = null;

    function hideAllPages() {

        categoriesPage.style.display = "none";
        productsPage.style.display = "none";
        detailPage.style.display = "none";

    }
    function showCategories() {

        hideAllPages();

        categoriesPage.style.display = "block";

        history.pushState({}, "", "occasions.html");

    }

    function showProducts(category) {

        hideAllPages();

        productsPage.style.display = "block";

        const info = categories[category];

        if (!info) {
            showCategories();
            return;
        }

        occasionTitle.textContent = info.titre;

        occasionDescription.textContent = info.description;

        productsContainer.innerHTML = "";


        // Filtrer les bouquets selon la catégorie

        const filteredProducts = window.occasionProducts.filter(function (product) {

            return product.category === category;

        });


        // Si aucun bouquet n'est trouvé

        if (filteredProducts.length === 0) {

            productsContainer.innerHTML =
                "<p>Aucun bouquet disponible pour cette occasion.</p>";

            return;

        }


        // Afficher les bouquets

        filteredProducts.forEach(function (product) {

            const card = document.createElement("div");

            card.className = "occasion-product-card";

            card.dataset.productId = product.id;

            card.innerHTML = `

                <img src="${product.image}" alt="${product.nom}">

                <h3>${product.nom}</h3>

                <p>${product.prix} Dh</p>

                <a href="#" class="discover">
                    Voir détails
                </a>

            `;

            productsContainer.appendChild(card);

        });


        history.pushState(
            {},
            "",
            "occasions.html?type=" + category
        );

    }


    // =========================
    // AFFICHER LES DETAILS
    // =========================

    function showDetails(product) {

        hideAllPages();

        detailPage.style.display = "block";

        currentProduct = product;

        detailImage.src = product.image;

        detailImage.alt = product.nom;

        detailName.textContent = product.nom;

        detailPrice.textContent = product.prix + " Dh";

        detailDescription.textContent = product.description;

        detailCategory.textContent = categories[product.category].titre;


        backProducts.href =
            "occasions.html?type=" + product.category;


        history.pushState(
            {},
            "",
            "occasions.html?type=" +
            product.category +
            "&product=" +
            product.id
        );

    }


    // =========================
    // CLIQUER SUR UN BOUQUET
    // =========================

    productsContainer.addEventListener("click", function (event) {

        const card = event.target.closest(".occasion-product-card");

        if (!card) {
            return;
        }

        event.preventDefault();

        const productId = card.dataset.productId;

        const product = window.occasionProducts.find(function (item) {

            return item.id === productId;

        });

        if (product) {

            showDetails(product);

        }

    });


    // =========================
    // AJOUTER AU PANIER
    // =========================

    addCartButton.addEventListener("click", function () {

        if (!currentProduct) {
            return;
        }

        let panier = JSON.parse(localStorage.getItem("panier")) || [];


        // Même structure que le panier existant

        const item = {

            id: currentProduct.id,

            nom: currentProduct.nom,

            prix: currentProduct.prix,

            image: currentProduct.image

        };


        panier.push(item);

        localStorage.setItem("panier", JSON.stringify(panier));


        alert(currentProduct.nom + " a été ajouté au panier !");

    });


    // =========================
    // RETOUR AUX BOUQUETS
    // =========================

    backProducts.addEventListener("click", function (event) {

        event.preventDefault();

        if (currentProduct) {

            showProducts(currentProduct.category);

        } else {

            showCategories();

        }

    });


    // =========================
    // LIRE LE LIEN AU CHARGEMENT
    // =========================

    function loadPageFromURL() {

        const params = new URLSearchParams(window.location.search);

        const category = params.get("type");

        const productId = params.get("product");


        // Si un bouquet est demandé

        if (productId) {

            const product = window.occasionProducts.find(function (item) {

                return item.id === productId;

            });

            if (product) {

                showDetails(product);

                return;

            }

        }


        // Si une catégorie est demandée

        if (category && categories[category]) {

            showProducts(category);

        } else {

            showCategories();

        }

    }


    // =========================
    // BOUTON RETOUR NAVIGATEUR
    // =========================

    window.addEventListener("popstate", function () {

        loadPageFromURL();

    });


    // =========================
    // DEMARRER LA PAGE
    // =========================

    loadPageFromURL();

});

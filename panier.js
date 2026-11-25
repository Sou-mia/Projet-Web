
const contenu = document.getElementById("contenu-panier");

const total = document.getElementById("total");

const boutonVider = document.getElementById("vider-panier");


function afficherPanier() {

    let panier = JSON.parse(
        localStorage.getItem("panier")
    ) || [];

    contenu.innerHTML = "";

    let somme = 0;

    if (panier.length === 0) {

        contenu.innerHTML = "<p>Votre panier est vide.</p>";

        total.textContent = "";

        return;
    }

    panier.forEach(function(bouquet, index) {

        somme += bouquet.prix;

        contenu.innerHTML += `
            <div class="article-panier">

                <img src="${bouquet.image}" width="100">

                <div>
                    <h3>${bouquet.nom}</h3>
                    <p>${bouquet.prix} DH</p>

                    <button onclick="supprimerBouquet(${index})">
                        Supprimer
                    </button>
                </div>

            </div>
        `;

    });

    total.textContent = "Total : " + somme + " DH";

}


/* Supprimer un bouquet */

function supprimerBouquet(index) {

    let panier = JSON.parse(
        localStorage.getItem("panier")
    ) || [];

    panier.splice(index, 1);

    localStorage.setItem(
        "panier",
        JSON.stringify(panier)
    );

    afficherPanier();

}


/* Vider tout le panier */

boutonVider.addEventListener("click", function() {

    localStorage.removeItem("panier");

    afficherPanier();

});


/* Afficher le panier au chargement */

afficherPanier();

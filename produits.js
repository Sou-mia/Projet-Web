
const produits = [
    { id: "coeur", nom: "Cœur de Ruban", prix: 300, image: "Images/3fleur.jpeg" },
    { id: "aube-pastel", nom: "Aube Pastel", prix: 150, image: "Images/4fleur.jpeg" },
    { id: "jardin", nom: "Jardin Enchanteur", prix: 200, image: "Images/7fleur.jpeg" },
    { id: "coffret", nom: "Coffret Tendresse", prix: 300, image: "Images/2fleur.jpeg" },
    { id: "soleil", nom: "Soleil Doré", prix: 150, image: "Images/15fleur.jpeg" },
    { id: "rose-poudree", nom: "Rose Poudrée", prix: 200, image: "Images/12fleur.jpeg" },
    { id: "harmonie", nom: "Harmonie Florale", prix: 250, image: "Images/8fleur.jpeg" },
    { id: "aube-fleuri", nom: "Aube fleuri", prix: 149, image: "Images/11fleur.jpeg" },
    { id: "passion", nom: "Passion Nocturne", prix: 250, image: "Images/13fleur.jpeg" },
    { id: "miel", nom: "Rayon de Miel", prix: 150, image: "Images/14fleur.jpeg" },
    { id: "nuage", nom: "Nuage Rose", prix: 200, image: "Images/7fleur.jpeg" },
    { id: "tulipes", nom: "Tulipes de Printemps", prix: 300, image: "Images/5fleur.jpeg" },
    { id: "zamioculcas", nom: "Zamioculcas Élégant", prix: 180, image: "Images/9fleur.jpeg" },
    { id: "cactus", nom: "Cactus Fleur Blanc", prix: 140, image: "Images/10fleur.jpeg" },
    { id: "blanc", nom: "Blanc Célester", prix: 220, image: "Images/blache.jpeg" },
    { id: "songe", nom: "Songe Bleu & Rose", prix: 260, image: "Images/19fleur.jpeg" },
    { id: "eclat", nom: "Éclat Poudré", prix: 190, image: "Images/Bouquet romantique.png" },
    { id: "sansevieria", nom: "Sansevieria Moderne", prix: 160, image: "Images/18fleur.jpeg" },
    { id: "pachira", nom: "Pachira Harmonie", prix: 240, image: "Images/17fleur.jpeg" },
    { id: "velours", nom: "Bouquet Velours", prix: 240, image: "Images/12fleur.jpeg" }
];

function ajouterAuPanier(id) {

    const produit = produits.find(function(p) {
        return p.id === id;
    });

    if (!produit) {
        alert("Produit introuvable !");
        return;
    }

    let panier = JSON.parse(localStorage.getItem("panier")) || [];

    panier.push({
        id: produit.id,
        nom: produit.nom,
        prix: produit.prix,
        image: produit.image
    });

    localStorage.setItem("panier", JSON.stringify(panier));

    alert(produit.nom + " a été ajouté au panier !");
}

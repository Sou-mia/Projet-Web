const imagesParCategorie = {
    "mariage": [
        "Images/mariage.jpeg",
        "Images/mariage2.jpeg",
        "Images/mariage3.jpeg",
        "Images/mariage4.jpeg",
        "Images/cate1.jpeg",
        "Images/5fleur.jpeg",
        "Images/blache.jpeg",
        "Images/12fleur.jpeg",
    ],

    "anniversaire": [
        "Images/birthday3.jpeg",
        "Images/birthday1.jpeg",
        "Images/birthday2.jpeg",
        "Images/cate2.jpeg",
        "Images/1fleur.jpeg",
        "Images/2fleur.jpeg",
        "Images/11fleur.jpeg",
        "Images/15fleur.jpeg",
    ],

    "saint-valentin": [
        "Images/saint.jpeg",
        "Images/14fleur.jpeg",
         "Images/13fleur.jpeg",
        "Images/12fleur.jpeg",
        "Images/saint4.jpeg",
        "Images/5fleur.jpeg",
         "Images/6fleur.jpeg",
        "Images/saint3.jpeg",
    ],

    "fete-des-meres": [
        "Images/cate1.jpeg",
        "Images/cate3.jpeg",
        "Images/cate2.jpeg",
        "Images/fete1.jpg",
         "Images/cate4.jpeg",
        "Images/felecitations1.jpg",
        "Images/Bouquet romantique.png",
        "Images/1fleur.jpeg",
    ],

    "remerciement": [
        "Images/remercement1.jpg",
        "Images/4fleur.jpeg",
        "Images/15fleur.jpeg",
        "Images/14fleur.jpeg",
        "Images/11fleur.jpeg",
        "Images/7fleur.jpeg",
        "Images/4fleur.jpeg",
        "Images/1fleur.jpeg",
    ],

    "naissance": [
        "Images/naissance1.jpg",
        "Images/25fleur.jpeg",
        "Images/21fleur.jpeg",
        "Images/blache.jpeg",
        "Images/22fleur.jpeg",
        "Images/felecitations1.jpg",
        "Images/2fleur.jpeg",
        "Images/23fleur.jpeg"
    ],

    "felicitations": [
        "Images/fete1.jpg",
        "Images/fete2.jpeg",
        "Images/naissance2.jpeg",
        "Images/20fleur.jpeg",
        "Images/4fleur.jpeg",
        "Images/15fleur.jpeg",
        "Images/14fleur.jpeg",
        "Images/11fleur.jpeg",
    ],

    "fetes": [
        "Images/fete1.jpg",
        "Images/fete2.jpeg",
        "Images/20fleur.jpeg",
        "Images/21fleur.jpeg",
        "Images/22fleur.jpeg",
        "Images/23fleur.jpeg",
        "Images/25fleur.jpeg",
        "Images/14fleur.jpeg"
    ]
};

function creerBouquets(category, bouquets, description) {
    const imgs = imagesParCategorie[category] || [];

    return bouquets.map((bouquet, index) => {
        return {
            id: category + "-" + (index + 1),
            nom: bouquet[0],
            prix: bouquet[1],
            image: imgs[index] || "Images/3fleur.jpeg",
            description: description,
            category: category
        };
    });
}

window.occasionProducts = [

   
    ...creerBouquets("mariage", [
        ["Rêve de Mariée", 450],
        ["Amour Éternel", 350],
        ["Cœur de Rose", 400],
        ["Élégance Blanche", 500],
        ["Douce Promesse", 380],
        ["Fleur de Bonheur", 550],
        ["Fleur de Mariage", 600],
        ["Éclat de Joie", 480],
    
    ],
    "Un bouquet élégant pour célébrer le plus beau jour de votre vie."),

    ...creerBouquets("anniversaire", [
        ["Joyeux Anniversaire", 250],
        ["Explosion de Couleurs", 300],
        ["Douce Surprise", 280],
        ["Bouquet Festif", 350],
        ["Éclat de Joie", 320],
        ["Bonheur Fleuri", 400],
        ["Fête en Fleurs", 450],
        ["Fleurs de Célébration", 500],
    ],
    "Un bouquet coloré pour rendre votre anniversaire encore plus spécial."),

    
    ...creerBouquets("saint-valentin", [
        ["Passion Rouge", 350],
        ["Mon Grand Amour", 400],
        ["Cœur de Ruban", 300],
        ["Romance Éternelle", 450],
        ["Douce Tendresse", 320],
        ["Déclaration d'Amour", 500],
        ["Fleur de Passion", 380],
        ["Fleur de Romantisme", 420],
    ],
    "Un bouquet romantique pour exprimer vos sentiments avec douceur."),

    
    ...creerBouquets("fete-des-meres", [
        ["Merci Maman", 300],
        ["Tendresse Rose", 350],
        ["Amour Maternel", 400],
        ["Douce Maman", 280],
        ["Fleur de Tendresse", 320],
        ["Cœur de Maman", 450],
        ["Fleur de Gratitude", 380],
        ["Fleur de Joie", 500]
    ],
    "Un bouquet plein de tendresse pour faire plaisir à votre maman."),

    
    ...creerBouquets("remerciement", [
        ["Merci Beaucoup", 200],
        ["Gratitude Fleurie", 250],
        ["Un Grand Merci", 300],
        ["Douce Attention", 280],
        ["Fleurs de Reconnaissance", 350],
        ["Petit Geste", 180],
        ["Fleur de Gratitude", 220],
        ["Fleur de Remerciement", 260]
    ],
    "Un bouquet délicat pour exprimer votre gratitude."),

   
    ...creerBouquets("naissance", [
        ["Bienvenue Bébé", 280],
        ["Petit Bonheur", 300],
        ["Douce Naissance", 350],
        ["Étoile de Bébé", 250],
        ["Tendresse Nouvelle", 320],
        ["Fleur de Vie", 400],
        ["Petit Miracle", 380],
        ["Fleur de Naissance", 450],
    ],
    "Un bouquet doux et délicat pour célébrer une nouvelle naissance."),

    
    ...creerBouquets("felicitations", [
        ["Bravo à Vous", 250],
        ["Grande Réussite", 300],
        ["Félicitations", 350],
        ["Fierté Fleurie", 280],
        ["Succès en Fleurs", 400],
        ["Un Nouveau Départ", 320],
        ["Fleur de Réussite", 450],
        ["Fleur de Succès", 380],
    ],
    "Un bouquet plein de couleurs pour célébrer une belle réussite."),

    
    ...creerBouquets("fetes", [
        ["Fête en Couleurs", 300],
        ["Joyeuse Célébration", 350],
        ["Bouquet de Fête", 280],
        ["Éclat Festif", 400],
        ["Moment Magique", 320],
        ["Fleurs de Célébration", 450],
        ["Joyeux Moment", 380],
        ["Celeste Fête", 500],
    ],
    "Un bouquet floral pour apporter de la joie à vos célébrations.")

];
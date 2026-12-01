document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn");
  const barre = document.querySelector(".barre");

  if (!btn || !barre) return;

  // Ouvrir / fermer le menu au clic sur le bouton burger
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    barre.classList.toggle("open");
  });

  // Fermer le menu lorsqu'on clique sur un lien à l'intérieur
  barre.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      barre.classList.remove("open");
    });
  });

  // Fermer le menu si on clique en dehors
  document.addEventListener("click", (e) => {
    if (!barre.contains(e.target) && !btn.contains(e.target)) {
      barre.classList.remove("open");
    }
  });
});
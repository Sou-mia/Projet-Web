document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.getElementById("searchBtn");
  const searchModal = document.getElementById("searchModal");
  const closeSearch = document.getElementById("closeSearch");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const barre = document.querySelector(".barre");

  if (!searchBtn || !searchModal || !searchInput || !searchResults) return;

  // Récupère tes produits depuis produits.js si disponibles, sinon liste par défaut
  const items =
    Array.isArray(window.produits) && window.produits.length > 0
      ? window.produits
      : [
          { nom: "Bouquet Roses Douces", categorie: "Bouquets", lien: "produit-detail.html" },
          { nom: "Coffret Souvenirs Floraux", categorie: "Occasions", lien: "occasions.html" },
          { nom: "Composition Pivoines & Jasmin", categorie: "Bouquets", lien: "produit-detail.html" },
          { nom: "Cadeau Anniversaire Fleuri", categorie: "Occasions", lien: "occasions.html" }
        ];

  function renderResults(query = "") {
    const q = query.trim().toLowerCase();
    searchResults.innerHTML = "";

    const filtered = items.filter((item) => {
      const nom = (item.nom || item.name || "").toLowerCase();
      const cat = (item.categorie || item.category || "").toLowerCase();
      return !q || nom.includes(q) || cat.includes(q);
    });

    if (filtered.length === 0) {
      searchResults.innerHTML = `<li class="search-empty">Aucun résultat pour "${query}".</li>`;
      return;
    }

    filtered.slice(0, 8).forEach((item) => {
      const nom = item.nom || item.name || "Produit";
      const cat = item.categorie || item.category || "";
      const lien = item.lien || item.url || "produit-detail.html";

      const li = document.createElement("li");
      li.innerHTML = `<a href="${lien}"><span>${nom}</span><small>${cat}</small></a>`;
      searchResults.appendChild(li);
    });
  }

  function openModal() {
    if (barre) barre.classList.remove("open");
    searchModal.classList.add("open");
    searchModal.setAttribute("aria-hidden", "false");
    renderResults(searchInput.value);
    setTimeout(() => searchInput.focus(), 50);
  }

  function closeModal() {
    searchModal.classList.remove("open");
    searchModal.setAttribute("aria-hidden", "true");
  }

  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openModal();
  });

  closeSearch.addEventListener("click", closeModal);

  searchModal.addEventListener("click", (e) => {
    if (e.target === searchModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchModal.classList.contains("open")) {
      closeModal();
    }
  });

  searchInput.addEventListener("input", (e) => {
    renderResults(e.target.value);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn");
  const barre = document.querySelector(".barre");

  if (!btn || !barre) return;

  
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    barre.classList.toggle("open");
  });


  barre.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      barre.classList.remove("open");
    });
  });

  
  document.addEventListener("click", (e) => {
    if (!barre.contains(e.target) && !btn.contains(e.target)) {
      barre.classList.remove("open");
    }
  });
});
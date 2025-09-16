// Script básico para resaltar cócteles al pasar el ratón
document.addEventListener("DOMContentLoaded", () => {
  const cocteles = document.querySelectorAll(".coctel");

  cocteles.forEach(c => {
    c.addEventListener("mouseenter", () => {
      c.style.backgroundColor = "#ffe0cc";
    });
    c.addEventListener("mouseleave", () => {
      c.style.backgroundColor = "#fff0e6";
    });
  });
});

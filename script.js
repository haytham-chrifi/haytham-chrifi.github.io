const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "✕" : "☰";
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

let language = "en";
const languageButton = document.querySelector(".lang-toggle");
languageButton.addEventListener("click", () => {
  language = language === "en" ? "fr" : "en";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-fr]").forEach(el => {
    el.innerHTML = el.dataset[language];
  });
  languageButton.textContent = language === "en" ? "FR" : "EN";
});
document.getElementById("year").textContent = new Date().getFullYear();

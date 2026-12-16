// Script du portfolio

// ouvre / ferme le menu sur telephone
var btnMenu = document.getElementById("btn-menu");
var menu = document.querySelector("nav");

if (btnMenu) {
    btnMenu.addEventListener("click", function () {
        menu.classList.toggle("ouvert");
    });
}

// bouton pour remonter en haut de la page
var btnHaut = document.getElementById("haut");

// on affiche le bouton seulement quand on a descendu un peu
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        btnHaut.style.display = "block";
    } else {
        btnHaut.style.display = "none";
    }
});

btnHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

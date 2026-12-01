
const botonMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

// Abrir y cerrar el menú
botonMenu.addEventListener("click", function () {
    menu.classList.toggle("show");
});

// Cerrar menú al seleccionar una opción
const enlacesMenu = menu.querySelectorAll("a");

enlacesMenu.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        menu.classList.remove("show");
    });
});

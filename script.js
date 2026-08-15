/* =====================================
   MOSTRAR LA SORPRESA
===================================== */

function mostrarSorpresa() {

    const inicio = document.getElementById("inicio");
    const sorpresa = document.getElementById("sorpresa");

    inicio.style.display = "none";

    sorpresa.classList.remove("oculto");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================
   ABRIR UNA DE LAS 4 SECCIONES
===================================== */

function abrirSeccion(nombre) {

    document.getElementById("sorpresa").style.display = "none";

    const secciones = document.querySelectorAll(".seccion");

    secciones.forEach(function(seccion) {
        seccion.classList.add("oculto");
    });

    document.getElementById(nombre).classList.remove("oculto");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================
   VOLVER AL MENU
===================================== */

function volverMenu() {

    const secciones = document.querySelectorAll(".seccion");

    secciones.forEach(function(seccion) {
        seccion.classList.add("oculto");
    });

    document.getElementById("sorpresa").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================
   ABRIR CARTA
===================================== */

function abrirCarta() {

    const sobre = document.querySelector(".sobre");

    const carta = document.getElementById("textoCarta");

    sobre.classList.toggle("abierto");

    setTimeout(function() {

        carta.classList.toggle("visible");

    }, 400);
}


/* =====================================
   FINAL
===================================== */

function mostrarFinal() {

    document.getElementById("sorpresa").style.display = "none";

    const secciones = document.querySelectorAll(".seccion");

    secciones.forEach(function(seccion) {
        seccion.classList.add("oculto");
    });

    document.getElementById("final").classList.remove("oculto");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
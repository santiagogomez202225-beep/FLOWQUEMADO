// ✅ IMPORTS
import { procesarTerminos as ejercicio10 } from "../src/ejercicio.10.js";
import { procesarVector as ejercicio11 } from "../src/ejercicio.11.js";
import { mostrarMaximo as ejercicio12 } from "../src/ejercicio.12.js";

// 🔹 CONFIG
const VERSION = '1.2.0';

// 🔹 HEALTH CHECK
function healthCheck() {
    return {
        status: 'ok',
        version: VERSION,
        timestamp: new Date().toISOString(),
        mensaje: 'sistema funcionando correctamente'
    };
}

// 🔹 GLOBAL
window.verificarSistema = () => {
    const r = healthCheck();
    document.getElementById('status').textContent =
        `${r.mensaje} | ${r.timestamp}`;
};

// 🔹 CALCULAR
window.calcular = () => {
    const opcion = document.getElementById("selectorEjercicio").value;

    if (opcion === "10") ejercicio10();
    if (opcion === "11") ejercicio11();
    if (opcion === "12") ejercicio12();
};

// 🔹 TEST (SIN CONSOLA)
window.test = () => {
    const opcion = document.getElementById("selectorEjercicio").value;

    if (opcion === "10") {
        document.getElementById("terminosInput").value = 6;
        ejercicio10();
    }

    if (opcion === "11") {
        document.getElementById("vectorInput").value = "1,2,3,4";
        ejercicio11();
    }

    if (opcion === "12") {
        document.getElementById("arrayInput").value = "5,8,2,10";
        ejercicio12();
    }
};

// 🔹 MOSTRAR INPUT SEGÚN EJERCICIO
function mostrarInputSegunEjercicio() {
    const opcion = document.getElementById("selectorEjercicio").value;

    document.getElementById("input10").style.display = "none";
    document.getElementById("input11").style.display = "none";
    document.getElementById("input12").style.display = "none";

    if (opcion === "10") {
        document.getElementById("input10").style.display = "block";
    }

    if (opcion === "11") {
        document.getElementById("input11").style.display = "block";
    }

    if (opcion === "12") {
        document.getElementById("input12").style.display = "block";
    }
}

// 🔹 INICIO
document.addEventListener('DOMContentLoaded', () => {
    verificarSistema();

    document
        .getElementById("selectorEjercicio")
        .addEventListener("change", mostrarInputSegunEjercicio);

    mostrarInputSegunEjercicio();
});
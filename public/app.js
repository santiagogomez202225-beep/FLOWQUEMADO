import { mostrarPotencia, calculatePower } from "../src/ejercicio.9.js";
import { procesarTerminos, generateFibonacci } from "../src/ejercicio.10.js";
import { procesarVector, sumArrayElements } from "../src/ejercicio.11.js";
import { mostrarMaximo, findMaxValue } from "../src/ejercicio.12.js";

// 🔹 CALCULAR
window.calcular = () => {
    const opcion = document.getElementById("selectorEjercicio").value;

    if (opcion === "9") mostrarPotencia();
    if (opcion === "10") procesarTerminos();
    if (opcion === "11") procesarVector();
    if (opcion === "12") mostrarMaximo();
};

// 🔹 TEST TODOS
window.test = () => {
    const resultado = document.getElementById("resultado");

    let salida = "<li>🧪 Ejecutando TODOS los tests...</li>";

    const pot = calculatePower(2,3);
    salida += `<li>Ej 9 (Potencia): ${pot === 8 ? "✔ OK" : "❌ ERROR"}</li>`;

    const fib = generateFibonacci(5);
    salida += `<li>Ej 10 (Fibonacci): ${JSON.stringify(fib) === JSON.stringify([0,1,1,2,3]) ? "✔ OK" : "❌ ERROR"}</li>`;

    const suma = sumArrayElements([1,2,3,4]);
    salida += `<li>Ej 11 (Suma): ${suma === 10 ? "✔ OK" : "❌ ERROR"}</li>`;

    const max = findMaxValue([5,8,2,10]);
    salida += `<li>Ej 12 (Máximo): ${max === 10 ? "✔ OK" : "❌ ERROR"}</li>`;

    resultado.innerHTML = salida;
};

// 🔹 TEST INDIVIDUAL
window.testIndividual = () => {
    const opcion = document.getElementById("selectorEjercicio").value;
    const resultado = document.getElementById("resultado");

    let salida = "<li>🧪 Test individual</li>";

    if (opcion === "9") {
        const r = calculatePower(2,3);
        salida += `<li>${r === 8 ? "✔ OK" : "❌ ERROR"}</li>`;
    }

    if (opcion === "10") {
        const r = generateFibonacci(5);
        salida += `<li>${JSON.stringify(r) === JSON.stringify([0,1,1,2,3]) ? "✔ OK" : "❌ ERROR"}</li>`;
    }

    if (opcion === "11") {
        const r = sumArrayElements([1,2,3,4]);
        salida += `<li>${r === 10 ? "✔ OK" : "❌ ERROR"}</li>`;
    }

    if (opcion === "12") {
        const r = findMaxValue([5,8,2,10]);
        salida += `<li>${r === 10 ? "✔ OK" : "❌ ERROR"}</li>`;
    }

    resultado.innerHTML = salida;
};

// 🔹 INPUTS
function mostrarInputSegunEjercicio() {
    const opcion = document.getElementById("selectorEjercicio").value;

    document.getElementById("input9").style.display = "none";
    document.getElementById("input10").style.display = "none";
    document.getElementById("input11").style.display = "none";
    document.getElementById("input12").style.display = "none";

    document.getElementById("resultado").innerHTML = "";

    if (opcion === "9") document.getElementById("input9").style.display = "block";
    if (opcion === "10") document.getElementById("input10").style.display = "block";
    if (opcion === "11") document.getElementById("input11").style.display = "block";
    if (opcion === "12") document.getElementById("input12").style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("selectorEjercicio")
        .addEventListener("change", mostrarInputSegunEjercicio);

    mostrarInputSegunEjercicio();
});
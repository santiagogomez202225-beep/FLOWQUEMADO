import { procesarTerminos, generateFibonacci } from "../src/ejercicio.10.js";
import { procesarVector, sumArrayElements } from "../src/ejercicio.11.js";
import { mostrarMaximo, findMaxValue } from "../src/ejercicio.12.js";

// 🔹 CALCULAR
window.calcular = () => {
    const opcion = document.getElementById("selectorEjercicio").value;

    if (opcion === "10") procesarTerminos();
    if (opcion === "11") procesarVector();
    if (opcion === "12") mostrarMaximo();
};

window.testIndividual = () => {
    const opcion = document.getElementById("selectorEjercicio").value;
    const resultado = document.getElementById("resultado");

    let salida = "<li>🧪 Ejecutando test del ejercicio...</li>";

    if (opcion === "10") {
        const data = generateFibonacci(5);
        const ok = JSON.stringify(data) === JSON.stringify([0,1,1,2,3]);

        salida += `
            <li><b>Ejercicio 10 (Fibonacci)</b></li>
            <li>Resultado: ${data.join(",")}</li>
            <li>${ok ? "✔ OK" : "❌ ERROR"}</li>
        `;
    }

    if (opcion === "11") {
        const data = sumArrayElements([1,2,3,4]);
        const ok = data === 10;

        salida += `
            <li><b>Ejercicio 11 (Suma)</b></li>
            <li>Resultado: ${data}</li>
            <li>${ok ? "✔ OK" : "❌ ERROR"}</li>
        `;
    }

    if (opcion === "12") {
        const data = findMaxValue([5,8,2,10]);
        const ok = data === 10;

        salida += `
            <li><b>Ejercicio 12 (Máximo)</b></li>
            <li>Resultado: ${data}</li>
            <li>${ok ? "✔ OK" : "❌ ERROR"}</li>
        `;
    }

    resultado.innerHTML = salida;
};
// 🔹 TEST VISUAL (TODOS 🔥)
window.test = () => {
    const resultado = document.getElementById("resultado");

    let salida = "<li>🧪 Ejecutando TODOS los tests...</li>";

    // 🔹 TEST 10
    const fib = generateFibonacci(5);
    const fibOk = JSON.stringify(fib) === JSON.stringify([0,1,1,2,3]);

    salida += `
        <li><b>Ejercicio 10 (Fibonacci)</b></li>
        <li>Resultado: ${fib.join(",")}</li>
        <li>${fibOk ? "✔ OK" : "❌ ERROR"}</li>
    `;

    // 🔹 TEST 11
    const suma = sumArrayElements([1,2,3,4]);
    const sumaOk = suma === 10;

    salida += `
        <li><b>Ejercicio 11 (Suma)</b></li>
        <li>Resultado: ${suma}</li>
        <li>${sumaOk ? "✔ OK" : "❌ ERROR"}</li>
    `;

    // 🔹 TEST 12
    const max = findMaxValue([5,8,2,10]);
    const maxOk = max === 10;

    salida += `
        <li><b>Ejercicio 12 (Máximo)</b></li>
        <li>Resultado: ${max}</li>
        <li>${maxOk ? "✔ OK" : "❌ ERROR"}</li>
    `;

    resultado.innerHTML = salida;
};

// 🔹 INPUTS DINÁMICOS
function mostrarInputSegunEjercicio() {
    const opcion = document.getElementById("selectorEjercicio").value;

    document.getElementById("input10").style.display = "none";
    document.getElementById("input11").style.display = "none";
    document.getElementById("input12").style.display = "none";

    document.getElementById("resultado").innerHTML = "";

    if (opcion === "10") document.getElementById("input10").style.display = "block";
    if (opcion === "11") document.getElementById("input11").style.display = "block";
    if (opcion === "12") document.getElementById("input12").style.display = "block";
}

// INIT
document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("selectorEjercicio")
        .addEventListener("change", mostrarInputSegunEjercicio);

    mostrarInputSegunEjercicio();
});
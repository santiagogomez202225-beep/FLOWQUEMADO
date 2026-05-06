// 🔥 LÓGICA
export function calculatePower(base, exp) {
    if (isNaN(base) || isNaN(exp) || exp < 0) return null;

    let potencia = 1;

    for (let i = 1; i <= exp; i++) {
        potencia *= base;
    }

    return potencia;
}

// 🌐 DOM
export function mostrarPotencia() {
    let base = parseInt(document.getElementById("baseInput").value);
    let exp = parseInt(document.getElementById("exponenteInput").value);

    let resultado = calculatePower(base, exp);

    document.getElementById("resultado").innerHTML =
        `<li>${base} elevado a ${exp} es: ${resultado}</li>`;
}
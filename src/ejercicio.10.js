// 🔥 LÓGICA
export function generateFibonacci(terms) {
    if (isNaN(terms) || terms < 1) return [];

    let n1 = 0, n2 = 1;
    let result = [];

    for (let i = 0; i < terms; i++) {
        result.push(n1);
        [n1, n2] = [n2, n1 + n2];
    }

    return result;
}

// 🌐 DOM
export function procesarTerminos() {
    let terminos = parseInt(document.getElementById("terminosInput").value);

    const lista = generateFibonacci(terminos);

    document.getElementById("resultado").innerHTML =
        lista.map(n => `<li>${n}</li>`).join("");
}
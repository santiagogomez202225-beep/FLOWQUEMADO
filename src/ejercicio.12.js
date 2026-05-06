// 🔥 LÓGICA
export function findMaxValue(array) {
    if (array.length === 0) return null;

    let max = array[0];

    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
    }

    return max;
}

// 🌐 DOM
export function mostrarMaximo() {
    let texto = document.getElementById("arrayInput").value;

    let array = texto
        .split(",")
        .map(x => Number(x.trim()))
        .filter(x => !isNaN(x));

    let maximo = findMaxValue(array);

    document.getElementById("resultado").innerHTML =
        `<li>Máximo: ${maximo}</li>`;
}
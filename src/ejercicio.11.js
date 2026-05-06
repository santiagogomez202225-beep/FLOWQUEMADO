// 🔥 LÓGICA
export function sumArrayElements(arr) {
    let suma = 0;
    for (let i = 0; i < arr.length; i++) {
        suma += arr[i];
    }
    return suma;
}

// 🌐 DOM
export function procesarVector() {
    let texto = document.getElementById("vectorInput").value;

    let array = texto
        .split(",")
        .map(x => Number(x.trim()))
        .filter(x => !isNaN(x));

    let suma = sumArrayElements(array);

    document.getElementById("resultado").innerHTML =
        `<li>La suma es: ${suma}</li>`;
}
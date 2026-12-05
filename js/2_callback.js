const formCallback = document.getElementById("formCallback"); // Cambia a querySelector(".formCallback") si es clase
const inputPrecio = document.getElementById("precio");
const inputDescuento = document.getElementById("descuento");
const resultadoCallback = document.getElementById("resultadoCallback");

function calcularTotalConDescuento(precio, descuento, callback) {
    setTimeout(() => {
        const precioNum = Number(precio);
        const descuentoNum = Number(descuento);

        if (isNaN(precioNum) || precioNum <= 0) {
            callback("El precio debe ser un número mayor a 0", null);
            return;
        }
        if (descuento.trim() === "" || isNaN(descuentoNum) || descuentoNum < 0 || descuentoNum > 100) {
            callback("El descuento debe estar entre 0 y 100%", null);
            return;
        }

        const ahorro = (precioNum * descuentoNum) / 100;
        const total = precioNum - ahorro;

        callback(null, { precioOriginal: precioNum, descuento: descuentoNum, total });
    }, 1000);
}

formCallback.addEventListener("submit", (event) => {
    event.preventDefault();

    resultadoCallback.innerHTML = "<p style='color: gray;'>Calculando...</p>";

    calcularTotalConDescuento(inputPrecio.value, inputDescuento.value, (error, datos) => {
        if (error) {
            resultadoCallback.innerHTML = `<p style='color: red;'>${error}</p>`;
            return;
        }
        resultadoCallback.innerHTML = `
            <p style='color: green;'>
                Precio: $${datos.precioOriginal} | Descuento: ${datos.descuento}% |
                <strong>Total: $${datos.total}</strong>
            </p>
        `;
    });
});

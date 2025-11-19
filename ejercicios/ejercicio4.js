let valor = 0;
const span = document.getElementById("contador");

document.getElementById("mas").addEventListener("click", () => {
    valor++;
    span.textContent = valor;
});

document.getElementById("menos").addEventListener("click", () => {
    if (valor > 0) {
        valor--;
        span.textContent = valor;
    } else {
        alert("El contador no puede bajar de cero");
    }
});

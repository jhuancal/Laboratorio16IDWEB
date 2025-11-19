const boton = document.getElementById("cambiar");
const parrafo = document.getElementById("texto");

boton.addEventListener("click", () => {
    parrafo.textContent = "Texto cambiado";
});

const entrada = document.getElementById("entrada");
const lista = document.getElementById("lista");

document.getElementById("agregar").addEventListener("click", () => {
    if (entrada.value.trim() !== "") {
        const li = document.createElement("li");
        li.textContent = entrada.value;
        lista.appendChild(li);
        entrada.value = "";
    }
});

document.getElementById("borrar").addEventListener("click", () => {
    if (lista.lastChild) {
        lista.removeChild(lista.lastChild);
    }
});

const form = document.getElementById("formulario");

form.addEventListener("submit", e => {
    e.preventDefault();
    document.querySelectorAll("span.error").forEach(s => s.remove());

    if (form.nombre.value.trim() === "") {
        const span = document.createElement("span");
        span.textContent = "Nombre requerido";
        span.style.color = "red";
        span.classList.add("error");
        form.nombre.insertAdjacentElement("afterend", span);
    }

    if (form.correo.value.trim() === "") {
        const span = document.createElement("span");
        span.textContent = "Correo requerido";
        span.style.color = "red";
        span.classList.add("error");
        form.correo.insertAdjacentElement("afterend", span);
    }
});

import { horadeaventura } from "./datos.js";

const select = document.getElementById("selector");
const tarjeta = document.getElementById("tarjeta");
const imagen = document.getElementById("imagen");
const nombre = document.getElementById("nombre");
const descripcion = document.getElementById("descripcion");

select.addEventListener("change", function () {
    const valorSeleccionado = Number(select.value);

    const personaje = horadeaventura.find(
        elemento => elemento.id === valorSeleccionado
    );

    if (personaje) {
        imagen.src = personaje.imagen;
        imagen.alt = personaje.nombre;
        imagen.hidden = false;

        nombre.textContent = personaje.nombre;
        descripcion.textContent = personaje.descripcion;

        tarjeta.style.borderColor = personaje.color;
    }
});

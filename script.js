
// Seleccionar elementos del DOM
const form = document.querySelector("form");
const tablaBody = document.querySelector("tbody");

// Escuchar evento de envío del formulario
form.addEventListener("submit", function (e) {
    e.preventDefault(); // Evita que la página recargue

    // Obtener valores de los campos
    const nombre = form.querySelector('input[type="text"]').value;
    const documento = form.querySelector('input[type="number"]').value;
    const especialidad = form.querySelector("select").value;
    const fecha = form.querySelector('input[type="date"]').value;
    const hora = form.querySelector('input[type="time"]').value;

    // Crear fila nueva
    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td>${nombre}</td>
        <td>${documento}</td>
        <td>${especialidad}</td>
        <td>${fecha}</td>
        <td>${hora}</td>
        <td>
            <button class="btn editar">Editar</button>
            <button class="btn eliminar">Eliminar</button>
        </td>
    `;

    // Agregar fila a la tabla
    tablaBody.appendChild(fila);

    // Limpiar formulario
    form.reset();

    // Agregar funcionalidad a los botones de la nueva fila
    agregarEventosFila(fila);
});

// Función que activa eventos de los botones
function agregarEventosFila(fila) {
    const btnEliminar = fila.querySelector(".eliminar");
    const btnEditar = fila.querySelector(".editar");

    // Eliminar cita
    btnEliminar.addEventListener("click", () => {
        fila.remove();
    });

    // Editar cita (estructura base)
    btnEditar.addEventListener("click", () => {
        alert("Función de edición en construcción.");
    });
}

// Activar eventos para las filas ya existentes en el HTML
document.querySelectorAll("tbody tr").forEach(fila => agregarEventosFila(fila));

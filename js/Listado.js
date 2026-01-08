// Referencias globales
const formulario = document.getElementById("formRegistro");
const listado = document.getElementById("listado");

// Al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    if (listado) mostrarDatos(); // Solo si estamos en la página de la tabla
    if (formulario) comprobarEdicion(); // Solo si estamos en el formulario
});

// --- LÓGICA DEL FORMULARIO ---

if (formulario) {
    formulario.addEventListener("submit", function(e) {
        e.preventDefault();

        const nuevaPersona = {
            fechaCita: document.getElementById("fecha").value,
            horaCita: document.getElementById("hora").value,
            nombre: document.getElementById("nombre").value,
            apellidos: document.getElementById("apellidos").value,
            telefono: document.getElementById("telefono").value,
            dni: document.getElementById("dni").value,
            fechaNacimiento: document.getElementById("fechaNacimiento").value,
            observaciones: document.getElementById("observaciones").value
        };

        let datos = JSON.parse(localStorage.getItem("persona")) || [];
        const editIndex = localStorage.getItem("editIndex");

        if (editIndex !== null) {
            // Si estamos editando, reemplazamos en esa posición
            datos[editIndex] = nuevaPersona;
            localStorage.removeItem("editIndex");
        } else {
            // Si es nuevo, añadimos al final
            datos.push(nuevaPersona);
        }

        localStorage.setItem("persona", JSON.stringify(datos));
        formulario.reset();
        window.location.href = "Listado.html"; // Redirigir tras guardar
    });
}

// Función para rellenar el formulario si venimos de "Modificar"
function comprobarEdicion() {
    const index = localStorage.getItem("editIndex");
    if (index !== null) {
        const datos = JSON.parse(localStorage.getItem("persona"));
        const p = datos[index];
        
        document.getElementById("fecha").value = p.fechaCita;
        document.getElementById("hora").value = p.horaCita;
        document.getElementById("nombre").value = p.nombre;
        document.getElementById("apellidos").value = p.apellidos;
        document.getElementById("telefono").value = p.telefono;
        document.getElementById("dni").value = p.dni;
        document.getElementById("fechaNacimiento").value = p.fechaNacimiento;
        document.getElementById("observaciones").value = p.observaciones;
        
        // Cambiar texto del botón
        document.getElementById("submitButton").innerText = "Guardar Cambios";
    }
}

// --- LÓGICA DEL LISTADO ---

function mostrarDatos() {
    if (!listado) return;
    listado.innerHTML = "";
    const datos = JSON.parse(localStorage.getItem("persona")) || [];

    datos.forEach((persona, index) => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${persona.fechaCita}</td> 
            <td>${persona.horaCita}</td> 
            <td>${persona.nombre}</td> 
            <td>${persona.apellidos}</td> 
            <td>${persona.telefono}</td> 
            <td>${persona.dni}</td> 
            <td>${persona.fechaNacimiento}</td> 
            <td>${persona.observaciones}</td>
            <td>
                <button onclick="prepararModificar(${index})">Modificar</button>
                <button onclick="borrar(${index})" class="btn-borrar">Borrar</button>
            </td>`;
        listado.appendChild(fila);
    });
}

function prepararModificar(index) {
    localStorage.setItem("editIndex", index);
    window.location.href = "Citas.html"; // Cambia al nombre real de tu archivo de formulario
}

function borrar(index) {
    if (confirm("¿Seguro que quieres eliminar esta cita?")) {
        let datos = JSON.parse(localStorage.getItem("persona")) || [];
        datos.splice(index, 1);
        localStorage.setItem("persona", JSON.stringify(datos));
        mostrarDatos();
    }
}
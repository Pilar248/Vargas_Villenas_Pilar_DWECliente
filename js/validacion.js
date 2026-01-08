function validarFecha(event) {
    const inputFecha = document.getElementById('fecha');
    const mensaje = document.getElementById('mensaje');

    const fechaSeleccionada = new Date(inputFecha.value);
    const hoy = new Date();

    // Normalizar horas
    hoy.setHours(0, 0, 0, 0);
    fechaSeleccionada.setHours(0, 0, 0, 0);

    // Si la fecha es anterior a hoy, se permite agendar cita
    if (fechaSeleccionada < hoy) {
        mensaje.textContent = "No puedes agendar citas en días anteriores a hoy.";
        mensaje.style.color = "red";
        event.preventDefault();
        return false;
    }
}


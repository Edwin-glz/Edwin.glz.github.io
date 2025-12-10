// --- Enviar mensaje de Atención al Cliente ---
function enviarMensaje(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const mensaje = document.getElementById("mensaje").value;

    if (nombre && correo && mensaje) {
        // Ocultar formulario y mostrar confirmación
        document.getElementById("form-contacto").style.display = "none";
        document.getElementById("confirmacion").style.display = "block";
    } else {
        alert("Por favor completa todos los campos.");
    }
}
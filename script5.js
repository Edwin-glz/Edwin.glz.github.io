// --- Variables globales ---
let carrito = [];
let total = 0;

// --- Agregar al carrito ---
function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;
    mostrarCarrito();
}

// --- Mostrar carrito ---
function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    carrito.forEach((item, index) => {
        lista.innerHTML += `
            <li>
                ${item.nombre} - $${item.precio.toLocaleString()} MXN
                <button onclick="eliminarCarrito(${index})">❌</button>
            </li>
        `;
    });

    document.getElementById("total").textContent = `Total: $${total.toLocaleString()} MXN`;
}

// --- Eliminar un auto del carrito ---
function eliminarCarrito(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    mostrarCarrito();
}

// --- Mostrar formulario de pago ---
function mostrarFormularioPago() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío. Agrega un auto antes de pagar.");
        return;
    }
    document.getElementById("pago").style.display = "block";
}

// --- Procesar pago (simulación) ---
function procesarPago(event) {
    event.preventDefault();

    // Validación básica
    const tarjeta = document.getElementById("tarjeta").value;
    const nombre = document.getElementById("nombre").value;
    const expiracion = document.getElementById("expiracion").value;
    const cvv = document.getElementById("cvv").value;

    if (tarjeta.length !== 16 || isNaN(tarjeta)) {
        alert("El número de tarjeta debe tener 16 dígitos.");
        return;
    }
    if (cvv.length !== 3 || isNaN(cvv)) {
        alert("El CVV debe tener 3 dígitos.");
        return;
    }

    // Ocultar formulario y carrito
    document.getElementById("pago").style.display = "none";
    document.getElementById("carrito").style.display = "none";

    // Mostrar mensaje final
    document.getElementById("mensaje-final").style.display = "block";
}

// --- Inicializar botón COMPRAR ---
document.addEventListener("DOMContentLoaded", function () {
    const botonComprar = document.querySelector(".button1");
    if (botonComprar) {
        botonComprar.addEventListener("click", function () {
            agregarCarrito("Nissan Kicks Play e-POWER 2025", 513900);
        });
    }
});
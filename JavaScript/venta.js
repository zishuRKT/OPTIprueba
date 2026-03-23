const selectCantidad = document.getElementById("cantidad");
const precioTotal = document.getElementById("precioTotal");
const totalFinal = document.getElementById("totalFinal");
const filaProducto = document.getElementById("productoFila");
const btnEliminar = document.getElementById("btnEliminar");

const precioUnitario = 60;


selectCantidad.addEventListener("change", () => {
    const cantidad = parseInt(selectCantidad.value);
    const total = cantidad * precioUnitario;

    precioTotal.textContent = `S/. ${total}`;
    totalFinal.textContent = `S/. ${total}`;
});


btnEliminar.addEventListener("click", () => {
    filaProducto.style.display = "none";
    totalFinal.textContent = "S/. 0";
});
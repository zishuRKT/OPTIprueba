let precioOriginal = 60;
let precioFinal = 60;


document.getElementById("btnCodigo").addEventListener("click", function () {
    const codigo = document.getElementById("codDesc").value.trim().toUpperCase();

    if (codigo === "OPTIZISHU") {
        precioFinal = precioOriginal * 0.70; // 30% de descuento
        actualizarTotales();
        alert("✔ Código aplicado correctamente (30% de descuento)");
    } else {
        alert("❌ Código inválido");
    }
});


function actualizarTotales() {
    document.getElementById("total").innerText = "S/. " + precioFinal.toFixed(2);
    document.getElementById("totalFinal").innerText = "S/. " + precioFinal.toFixed(2);
}


document.getElementById("btnEnviar").addEventListener("click", function () {


    const campos = ["nombre","apellidos","correo","password1","password2","pais"];
    for (let id of campos) {
        if (document.getElementById(id).value.trim() === "") {
            alert("❌ Por favor completa todos los campos.");
            return;
        }
    }

   
    if (document.getElementById("password1").value !== document.getElementById("password2").value) {
        alert("❌ Las contraseñas no coinciden.");
        return;
    }


    if (!document.getElementById("terminos").checked) {
        alert("❌ Debes aceptar los términos y condiciones.");
        return;
    }

  
    let nombre = document.getElementById("nombre").value;
    let apellidos = document.getElementById("apellidos").value;
    let total = precioFinal.toFixed(2);

    let mensaje = `Hola, deseo adquirir el producto.%0A%0A` +
                  `Nombre: ${nombre} ${apellidos}%0A` +
                  `Producto: OPTI ZISHU PREMIUM%0A` +
                  `Total a pagar: S/. ${total}`;

   
    window.open(`https://wa.me/51947160396?text=${mensaje}`, "_blank");
});
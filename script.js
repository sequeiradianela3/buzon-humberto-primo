const URL_GOOGLE_SHEETS = "https://script.google.com/macros/s/AKfycbzu7cdDyC4mTiPUlDYGrn_cM_TPgze3bW0lIAYoJjgjnkyV5gXs6XHnTsAzpVk2euzzuw/exec";

const form = document.getElementById("formReclamo");
const btnEnviar = document.getElementById("btnEnviar");
const mensajeDiv = document.getElementById("mensajeExito");

function setError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (message) {
        input.classList.add("input-invalid");
        errorEl.textContent = message;
        return false;
    } else {
        input.classList.remove("input-invalid");
        errorEl.textContent = "";
        return true;
    }
}

function validarFormulario(datos) {
    const dniLimpio = datos.dni.replace(/\D/g, "");
    const telLimpio = datos.telefono.replace(/\D/g, "");

    const vNombre = setError("nombre", "err-nombre",
        datos.nombre.length < 3 ? "Ingresá nombre y apellido." : "");
    const vDni = setError("dni", "err-dni",
        !/^\d{7,8}$/.test(dniLimpio) ? "Ingresá un DNI válido de 7 u 8 números." : "");
    const vTel = setError("telefono", "err-telefono",
        telLimpio.length < 8 || telLimpio.length > 15 ? "Ingresá un teléfono válido (ej. 3494481234)." : "");
    const vCat = setError("categoria", "err-categoria",
        !datos.categoria ? "Seleccioná una categoría." : "");
    const vUbi = setError("ubicacion", "err-ubicacion",
        datos.ubicacion.length < 4 ? "Indicá la calle o esquina de referencia." : "");
    const vDesc = setError("descripcion", "err-descripcion",
        datos.descripcion.length < 10 ? "Describí brevemente el problema (mínimo 10 caracteres)." : "");

    return vNombre && vDni && vTel && vCat && vUbi && vDesc;
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const datosReporte = {
        fecha: new Date().toLocaleDateString("es-AR"),
        nombre: document.getElementById("nombre").value.trim(),
        dni: document.getElementById("dni").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        categoria: document.getElementById("categoria").value,
        ubicacion: document.getElementById("ubicacion").value.trim(),
        descripcion: document.getElementById("descripcion").value.trim()
    };

    if (!validarFormulario(datosReporte)) {
        return;
    }

    btnEnviar.disabled = true;
    btnEnviar.textContent = "Registrando reporte...";

    if (URL_GOOGLE_SHEETS !== "") {
        fetch(URL_GOOGLE_SHEETS, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datosReporte)
        })
            .then(() => mostrarConfirmacion(datosReporte.codigo))
            .catch(() => {
                alert("No se pudo enviar el reporte. Intentá nuevamente.");
                btnEnviar.disabled = false;
                btnEnviar.textContent = "Registrar reporte";
            });
    } else {
        setTimeout(() => mostrarConfirmacion(datosReporte.codigo), 500);
    }
});

function mostrarConfirmacion(codigo) {
    mensajeDiv.className = "hidden-msg success-box";
    mensajeDiv.innerHTML =
        "<strong>Reporte registrado.</strong>";

    form.reset();
    btnEnviar.disabled = false;
    btnEnviar.textContent = "Registrar reporte";
}
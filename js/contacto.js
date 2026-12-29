// Validación del formulario de contacto en el navegador.
document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("contacto-form");
    const estado = document.getElementById("estado-formulario");
    const campos = Array.from(formulario.querySelectorAll("input, select, textarea"));

    function validar(campo) {
        const valor = campo.value.trim();
        let error = "";

        if (campo.type === "checkbox" && !campo.checked) {
            error = "Debes leer y aceptar la información sobre privacidad.";
        } else if (campo.type !== "checkbox" && valor === "") {
            error = "Este campo es obligatorio.";
        } else if (campo.type === "email" && !campo.validity.valid) {
            error = "Introduce una dirección de correo válida.";
        } else if (campo.id === "nombre" && valor.length < 2) {
            error = "Introduce al menos dos caracteres.";
        } else if (campo.id === "mensaje" && valor.length < 10) {
            error = "El mensaje debe tener al menos 10 caracteres.";
        } else if (campo.maxLength > 0 && valor.length > campo.maxLength) {
            error = "Has superado el número máximo de caracteres.";
        }

        document.getElementById(campo.id + "-error").textContent = error;
        campo.setAttribute("aria-invalid", error ? "true" : "false");
        return error === "";
    }

    campos.forEach(function (campo) {
        campo.addEventListener("input", function () {
            if (campo.getAttribute("aria-invalid") === "true") {
                validar(campo);
            }
            estado.textContent = "";
            estado.className = "form-status";
        });
    });

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const invalidos = campos.filter(function (campo) {
            return !validar(campo);
        });

        if (invalidos.length > 0) {
            estado.textContent = "Revisa los campos indicados antes de continuar.";
            estado.className = "form-status form-status--error";
            invalidos[0].focus();
            return;
        }

        // La web es estática: se valida, pero no se envía ni almacena el mensaje.
        estado.textContent = "Formulario validado correctamente. En esta versión de demostración no se envía ningún mensaje.";
        estado.className = "form-status form-status--ok";
        formulario.reset();
        campos.forEach(function (campo) {
            campo.removeAttribute("aria-invalid");
            document.getElementById(campo.id + "-error").textContent = "";
        });
    });
});

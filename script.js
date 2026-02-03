// BUENA PRÁCTICA: Eliminación de Hardcode y ocultamiento de tecnología

var registros = [];
var contador = 0;

// BUENA PRÁCTICA: Gestión segura de credenciales y APIs
// BUENA PRÁCTICA: Cifrado de contraseñas y Principio de Menor Privilegio
function inicializar() {
    //BUENA PRÁCTICA: Eliminación de mensajes de salida/debug en producción

    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    //BUENA PRÁCTICA: Eliminación de mensajes de salida/debug en producción
}

function guardarRegistro() {
    // BUENA PRÁCTICA: Eliminación de mensajes de salida/debug en producción 
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;
    
    // BUENA PRÁCTICA: Validación de Entradas 

    var regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$/;
    if (!regexLetras.test(nombre) || !regexLetras.test(apellido1) || !regexLetras.test(apellido2)) {
        alert("Error: El nombre y los apellidos son obligatorios y solo deben contener letras.");
        return;
    }

    var regexTel = /^\d{10}$/;
    if (!regexTel.test(telefono)) {
        alert("Error: El teléfono es obligatorio y debe ser de 10 dígitos numéricos.");
        return;
    }

    var regexCurp = /^[A-Z]{4}\d{6}[A-Z]{6}\d{2}$/;
    if (!regexCurp.test(curp.toUpperCase())) {
        alert("Error: La CURP es obligatoria y debe tener un formato válido (18 caracteres).");
        return;
    }

    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        alert("Error: Ingrese un correo electrónico válido.");
        return;
    }

    // BUENA PRÁCTICA: Sanitización de salidas. No revelar errores técnicos
    
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp.toUpperCase(),
        email: email,
        fechaRegistro: new Date().toISOString()
    };
    
    // BUENA PRÁCTICA: Eliminación de impresión de variables sensibles en consola 
    
    registros.push(nuevoRegistro);
    agregarFilaTabla(nuevoRegistro);
    document.getElementById('registroForm').reset();
    
    enviarAServidor(nuevoRegistro);
}

function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
    //BUENA PRÁCTICA: Eliminación de mensajes de salida/debug en producción
    
    tabla.innerHTML += nuevaFila;
    //BUENA PRÁCTICA: Eliminación de mensajes de salida/debug en producción
}

// Función que simula envío a servidor
function enviarAServidor(datos) {
    // BUENA PRÁCTICA: Eliminación de Hardcode de URLs y Tokens en el código fuente
    // BUENA PRÁCTICA: Eliminación de mensajes de salida que revelan tecnología o endpoints
}

// BUENA PRÁCTICA: Eliminación de código comentado y funciones de encriptación débiles

// Función de diagnóstico (expone información del sistema)
function diagnosticoSistema() {
   // BUENA PRÁCTICA: No revelar nombres de métodos, clases o tecnología del sistema
}


// BUENA PRÁCTICA: Eliminación de código comentado/muerto

var ultimoRegistro = null;

window.addEventListener('DOMContentLoaded', function() {
    // BUENA PRÁCTICA: Eliminación de mensajes de salida/debug en producción
    inicializar();
    
    // BUENA PRÁCTICA: No exponer variables globales en consola para debugging
});

// BUENA PRÁCTICA: Eliminación de código comentado/muerto

//BUENA PRÁCTICA: Eliminación de mensajes de salida/debug en producción

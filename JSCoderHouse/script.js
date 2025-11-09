const personas = [];

function datosUsuario() {
let nombre = prompt("Ingresa tu nombre");
let edad = parseInt(prompt("Ingresa tu edad con 2 digitos"));

let nota1 = parseInt(prompt("Ingresa la primera nota"));
let nota2 = parseInt(prompt("Ingresa la segunda nota"));
let nota3 = parseInt(prompt("Ingresa la tercera nota"));

return {
    nombre: nombre,
    edad: edad,
    notas: [nota1, nota2, nota3]
};
}


function calcularPromedio (n1, n2, n3) {
    let suma = n1 + n2 + n3;
    return suma / 3;
};


function validarAprobacion (promedio) {
    if (promedio >= 6) {
        return "APROBADO";
    } else {
        return "DESAPROBADO";
    }
}

let datos = datosUsuario ();
let promedio = calcularPromedio(datos.notas[0], datos.notas[1], datos.notas[2]);
let estado = validarAprobacion(promedio);

alert("Alumno: " + datos.nombre + 
      "\nEdad: " + datos.edad + 
      "\nPromedio: " + promedio.toFixed(2) + 
      "\nEstado: " + estado);

let persona = {
    nombre: datos.nombre,
    edad: datos.edad,
    notas: datos.notas,
    promedio: promedio,
    estado: estado
};

personas.push(persona);
console.log(personas);


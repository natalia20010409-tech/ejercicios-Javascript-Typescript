var cantidadEdad = prompt("ingrese edad");
// se crea un condicional para en caso tal que la edad no sea
//definida
if (!cantidadEdad) {
    throw new Error("la edad no esta definida");
}
// se realiza esta adiccion para que no retorne error
var edadts = parseInt(cantidadEdad);
if (edadts >= 18) {
    alert("es mayor de edad");
}
else {
    alert("es menor");
}

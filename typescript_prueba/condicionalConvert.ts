let cantidadEdad : string | null = prompt("ingrese edad")

// se crea un condicional para en caso tal que la edad no sea
//definida

if (!cantidadEdad) {
    throw new Error ("la edad no esta definida");
}
//especificar que cantidad edad se creo para almacenar string
//se creo una nueva 
// se realiza esta adiccion para que no retorne error
let edadts: number = parseInt(cantidadEdad);

if (edadts >=18){
    alert("es mayor de edad")
} else {
    alert("es menor")
}


const cantidadNumeros = "4"; 
const numerosASumar = ["5", "7", "9", "2"];
const cantidadNumerosInt = parseInt(cantidadNumeros);
const numerosASumarint = parseInt(numerosASumar); 

let suma = 0;

for (let i = 0; i < cantidadNumerosInt ; i++) {
suma = suma + (numerosASumarint[i]);

}

let sumaTransformada = parseInt(suma); 
console.log(sumaTransformada);

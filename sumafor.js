const cantidadNumeros = "4";
//es una cadena simple, se debe convertir a int
const cantidadNumerosInt = parseInt(cantidadNumeros);

const numerosASumar = ["5", "7", "9", "2"];
//no se puede convertir a int porque es un arreglo con varias
//mini cadenas 

//se va acumular un numero, se debe sumar
let suma = 0;

for (let i = 0; i < cantidadNumerosInt; i++) {
  suma += parseInt(numerosASumar[i]);
}
let sumaTransformada = parseInt(suma);
console.log(sumaTransformada); 
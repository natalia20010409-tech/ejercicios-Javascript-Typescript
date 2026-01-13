const cantidadDePares = "3";
const pares = ["100 8", "200 7", "20 4"];
// no esta inicializado
let menores = [];
//let se usa si se va a modificar en un futuro
const cantidadDeParesint = parseInt(cantidadDePares);
//const se usa si no se va modificar y solo leer

for(let i = 0; i < cantidadDeParesint; i++) {
	const parASumar = pares[i].split(" ");

	//numeros vector A
	const numA = parseInt(parASumar[0]); 
	//numeros vector B
	const numB = parseInt(parASumar[1]);

	if (numA < numB) {
		menores.push(numA);
	} else {
		menores.push(numB); 
	}
}

console.log(menores.join(" "));
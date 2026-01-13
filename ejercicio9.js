//entradas
let edad = -3;
//salidas
let tarifa = null; //funciona el null para dejar tarifa vacia

if (edad > 0 && edad < 4){
    tarifa=0;
} else if (edad >= 4 && edad < 18) {
    tarifa = 5 ;
} else if (edad >=18 ){
    tarifa = 10
}
if (tarifa===null){  //por si ponen mal la edad

    console.log("edad equivocada")
}
console.log("su tarifa es:" +tarifa)
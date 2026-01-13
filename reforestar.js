/*
let superficie = 10000000;
let tipoArbol = null;

if (superficie > 1000000) {

    tipoArbol = 0.70 * superficie;
    console.log("se reforesta un total de pino en un ", tipoArbol)

    tipoArbol= 0.20 * superficie;
    console.log("se reforesta un total de oyamel en un ", tipoArbol)

    tipoArbol = 0.10 * superficie;
    console.log("se reforesta un total de cedro en un ", tipoArbol)
} else if (superficie <= 1000000) ; {

    tipoArbol = 0.50 * superficie; 
    console.log("se reforesta un total de pino en un ", tipoArbol)

    tipoArbol = 0.30 * superficie;
    console.log("se reforesta un total de oyamel en un ", tipoArbol)

    tipoArbol = 0.20 * superficie;
    console.log("se reforesta un total de cedro en un ", tipoArbol)
}
    /** */

//entradas 
let hectareas = 1000001 ;
//salidas 
let pino = null;
let oyamel = null;
let cedro = null;

if (hectareas <=1000000) {
    pino = hectareas * 0.5;
    oyamel = hectareas * 0.3;
    cedro = hectareas * 0.2;

} else {
    pino = hectareas * 0.7;
    oyamel = hectareas * 0.2;
    cedro = hectareas * 0.1;

}

console.log("se reforesta de la siguiente forma :")
console.log("se reforesta pino" ,pino);
console.log("se reforesta pino" ,oyamel);
console.log("se reforesta pino" ,cedro);
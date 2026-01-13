let num1 = 20; 
let num2 = 0;

// no puede ser puesto antes, porque no se sabe si es cero num2

if (num2 == 0 ) {
    console.log("es un error, el divisor no puede ser cero"); 
    
} else { 
    const division = num1/num2; 
    console.log ("Se puede dividir, el resultado es:" , division);
}

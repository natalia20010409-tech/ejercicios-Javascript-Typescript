//const nivel = "0";
let puntuacion = 0.4;
let bono = 2400;
let nivel =""; //inicializa con un vacio, solo tiene un valor cuando se le ingrese 
let dineroBono= null;  //no se que valor tendra al inicio, tendra un valor nulo mientras tanto

if (puntuacion === 0.0) {
    nivel = "inaceptable";
    dineroBono = bono * puntuacion;
} else if (puntuacion === 0.4) {
    nivel = "aceptable";
    dineroBono = bono * puntuacion;
} else if (puntuacion >= 0.6) {
    nivel = "meritorio";
    dineroBono = bono * puntuacion; 
} else {
    console.log("puntuacion invalida");
}

if (nivel !=="") /* SI NIVEL NO ESTA VACIO, SINO QUE TIENE UN VALOR , HCER LA NEGACION/** */ {
    console.log("su nivel es", nivel ,"su bono final es de:", dineroBono);
    
}
//if (nivel == "aceptable" || nivel =="meritorio" || nivel == "inaceptable") {
    //console.log("su nivel es", nivel ,"su bono final es de:", dineroBono);
//}

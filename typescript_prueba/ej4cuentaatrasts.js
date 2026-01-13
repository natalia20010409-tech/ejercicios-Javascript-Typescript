var Nstring = prompt("ingrese numero para el conteo");
// poner siempre cuando de string/null al mismo tiempo
//asi se declara vector tipado en typescript , en este caso sera un vector de numeros
var vectorN = [];
//chequeo
if (!Nstring) {
    throw new Error("el numero no esta deifinido");
}
var Numint = parseInt(Nstring);
for (var i = Numint; i >= 0; i--) {
    vectorN.push(i);
}
alert(vectorN);

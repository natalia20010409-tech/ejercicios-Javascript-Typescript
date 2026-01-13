let Nstring : string | null = prompt("ingrese numero para el conteo")

// poner siempre cuando de string/null al mismo tiempo

//asi se declara vector tipado en typescript , en este caso sera un vector de numeros
let vectorN : number [] = []

//chequeo
if (!Nstring) {
    throw new Error ("el numero no esta deifinido")

}

let Numint : number = parseInt(Nstring)

for (let i = Numint; i>=0 ; i--) {
    vectorN.push(i)
}

alert(vectorN)
import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function generarSecuencia() {
    const arr = [];
    for (let i = 0; i < 4; i++) {
        arr.push(Math.floor(Math.random() * 9) + 1);
    }
    return arr;
}


function evaluarIntento(secreto, intento) {
    const pistas = [];

    for (let i = 0; i < 4; i++) {
        if (intento[i] === secreto[i]) {
            pistas.push("Correcto"); 
        } else if (secreto.includes(intento[i])) {
            pistas.push("numero correcto, posicion incorrecta"); 
        } else {
            pistas.push("Incorrecta"); 
        }
    }
    return pistas;
}

console.log("=== ADIVINA LA SECUENCIA ===");

const secreto = generarSecuencia();
let intentos = 0;

function jugar() {
    if (intentos >= 10) {
        console.log("Perdiste. La secuencia era:", secreto.join(" "));
        rl.close();
        return;
    }

    rl.question(`Intento ${intentos + 1} (4 números separados por espacio): `, resp => {
        const numeros = resp.split(" ").map(n => parseInt(n));

        if (numeros.length !== 4 || numeros.some(isNaN)) {
            console.log("Entrada inválida.");
            return jugar();
        }

        const pistas = evaluarIntento(secreto, numeros);
        console.log("Pistas:", pistas.join(" "));

        if (pistas.every(p => p === "Correcto")) {
            console.log(`¡Ganaste en ${intentos + 1} intentos!`);
            rl.close();
            return;
        }

        intentos++;
        jugar();
    });
}

jugar();
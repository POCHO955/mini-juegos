import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let record = Infinity;

// ---------------- FUNCIONES ----------------
function generarNumero(estrategia) {
    let n;

    switch (estrategia) {
        case 1: 
            return Math.floor(Math.random() * 20) + 1;

        case 2: 
            do { n = Math.floor(Math.random() * 20) + 1; }
            while (n % 2 !== 0);
            return n;

        case 3: 
            function esPrimo(x) {
                if (x < 2) return false;
                for (let i = 2; i <= Math.sqrt(x); i++)
                    if (x % i === 0) return false;
                return true;
            }

            do { n = Math.floor(Math.random() * 20) + 1; }
            while (!esPrimo(n));
            return n;
    }
}


function iniciarJuego() {
    console.log("=== CARRERA DE NÚMEROS ===");

    console.log("Estrategias:");
    console.log("1) Números aleatorios");
    console.log("2) Números pares");
    console.log("3) Números primos");

    rl.question("Elige estrategia: ", e => {
        const estrategia = parseInt(e);
        if (![1, 2, 3].includes(estrategia)) return rl.close();

        rl.question("Ingresa número objetivo: ", obj => {
            const objetivo = parseInt(obj);
            let total = 0;
            let rondas = 0;
            let rechazos = 3;
            const historial = [];

            function ronda() {
                if (total === objetivo) {
                    console.log("¡Llegaste exactamente!");
                    console.log("Rondas usadas:", rondas);

                    if (rondas < record) {
                        record = rondas;
                        console.log("Nuevo récord!");
                    }

                    return preguntarReinicio();
                }

                if (total > objetivo) {
                    console.log("se paso -_-, ni modo perdio");
                    return preguntarReinicio();
                }

                const n = generarNumero(estrategia);
                console.log(`Número generado: ${n}`);
                rl.question("¿Aceptar? (s/n): ", r => {
                    if (r === "s") {
                        total += n;
                        historial.push(n);
                        rondas++;
                        console.log("Total:", total);
                    } else {
                        rechazos--;
                        console.log("Rechazos restantes:", rechazos);
                        if (rechazos === 0) {
                            console.log("No te quedan rechazos. Perdiste.");
                            return preguntarReinicio();
                        }
                    }
                    ronda();
                });
            }

            ronda();
        });
    });
}

function preguntarReinicio() {
    rl.question("¿Jugar de nuevo? (s/n): ", r => {
        if (r === "s") iniciarJuego();
        else rl.close();
    });
}

iniciarJuego();
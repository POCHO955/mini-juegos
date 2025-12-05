import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ------------------ FUNCIONES ------------------

// Generar número aleatorio según dificultad
function generarNumero(dificultad) {
    switch (dificultad) {
        case 1: return Math.floor(Math.random() * 10) + 1;     // Fácil 1-10
        case 2: return Math.floor(Math.random() * 50) + 1;     // Medio 1-50
        case 3: return Math.floor(Math.random() * 100) + 1;    // Difícil 1-100
    }
}

// Generar operación aleatoria
function generarOperacion(n1, n2) {
    const ops = ["+", "-", "*", "/"];
    const op = ops[Math.floor(Math.random() * ops.length)];

    let correcta = 0;

    switch (op) {
        case "+": correcta = n1 + n2; break;
        case "-": correcta = n1 - n2; break;
        case "*": correcta = n1 * n2; break;
        case "/": correcta = parseFloat((n1 / n2).toFixed(2)); break;
    }

    return { texto: `${n1} ${op} ${n2}`, correcta };
}

// Pregunta a un jugador
function preguntarJugador(jugador, dificultad, callback) {
    let puntos = 0;
    let racha = 0;

    let ronda = 1;

    function turno() {
        if (ronda > 5) return callback(puntos);

        const n1 = generarNumero(dificultad);
        const n2 = generarNumero(dificultad);
        const operacion = generarOperacion(n1, n2);

        rl.question(
            `Jugador ${jugador} - Pregunta ${ronda}: ${operacion.texto} = `,  
            resp => {
                if (parseFloat(resp) === operacion.correcta) {
                    console.log("Correcto!");
                    puntos++;
                    racha++;

                    if (racha === 3) {
                        console.log("BONUS de racha! +1 punto");
                        puntos++;
                        racha = 0;
                    }

                } else {
                    console.log(`Incorrecto. La respuesta era ${operacion.correcta}`);
                    racha = 0;
                }

                ronda++;
                turno();
            }
        );
    }

    turno();
}


// ------------------ MAIN ------------------
console.log("=== DUELO DE MATEMÁTICAS ===");
console.log("1) Fácil\n2) Medio\n3) Difícil");

rl.question("Elige dificultad: ", dif => {
    const dificultad = parseInt(dif);

    if (![1, 2, 3].includes(dificultad)) {
        console.log("Opción inválida");
        rl.close();
        return;
    }

    preguntarJugador(1, dificultad, puntos1 => {
        preguntarJugador(2, dificultad, puntos2 => {

            console.log(`Puntaje Final:\nJugador 1: ${puntos1}\nJugador 2: ${puntos2}`);

            if (puntos1 > puntos2) console.log("Gana el Jugador 1!");
            else if (puntos2 > puntos1) console.log("Gana el Jugador 2!");
            else console.log("Empate!");

            rl.close();
        });
    });
});

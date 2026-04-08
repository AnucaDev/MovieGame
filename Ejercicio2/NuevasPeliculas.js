/**
 * Nombre del archivo: AnaSaraPeliculas.js
 * Ejecución: node AnaSaraPeliculas.js
 */

const readline = require('readline');

// "CSS" para la consola usando códigos de colores ANSI
const estilo = {
    reset: "\x1b[0m",
    titulo: "\x1b[1;35m", // Negrita y Púrpura
    pregunta: "\x1b[1;36m", // Negrita y Cian
    respuesta: "\x1b[32m", // Verde
    borde: "\x1b[34m", // Azul
    error: "\x1b[31m"  // Rojo
};

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log(`\n${estilo.borde}==========================================${estilo.reset}`);
console.log(`${estilo.titulo}   🎬 BIENVENIDAS ANA Y SARA AL CINE 🎬   ${estilo.reset}`);
console.log(`${estilo.borde}==========================================${estilo.reset}\n`);

// Función para preguntar de forma secuencial
const iniciarEncuesta = () => {
    rl.question(`${estilo.pregunta}👉 ¿Cuál es tu película de ciencia ficción favorita? ${estilo.reset}`, (pelicula) => {
        
        rl.question(`${estilo.pregunta}👉 ¿Quién es el actor o actriz principal? ${estilo.reset}`, (actor) => {
            
            console.log(`\n${estilo.borde}--- RESUMEN DEL AVISTAMIENTO CINEMATOGRÁFICO ---${estilo.reset}`);
            console.log(`${estilo.respuesta}Película: ${pelicula.toUpperCase()}${estilo.reset}`);
            console.log(`${estilo.respuesta}Protagonista: ${actor}${estilo.reset}`);
            console.log(`${estilo.borde}------------------------------------------------${estilo.reset}\n`);
            
            console.log(`${estilo.titulo}¡Excelente elección! Guardando en la base de datos de Ana y Sara...${estilo.reset}`);
            
            rl.close();
        });
    });
};

// Manejo del cierre
rl.on('close', () => {
    console.log(`\n${estilo.pregunta}👋 ¡Hasta la próxima sesión de cine!${estilo.reset}\n`);
    process.exit(0);
});

// Ejecutar
iniciarEncuesta();
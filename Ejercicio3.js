import readline from "readline"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Ingrese el codigo generado:", (codigo) => {
    console.log(`\n===Ejercicio 3===\n`);
    const ultimosCuatro= codigo.slice(-4);
    console.log(`Los ultimos 4 caracteres son: ${ultimosCuatro}`);
    rl.close();

});

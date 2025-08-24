import readline from "readline"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Ingrese su nombre completo: ", (nombre)=>{
    console.log(`\n===Ejercicio 1===\n`);
     const fraseTrim= nombre.trim();
     const sinEspacios= fraseTrim.replace(/\s/g, "");
     console.log(`Su nombre es ${fraseTrim}`);
        console.log(`Su nombre tiene ${sinEspacios.length} caracteres`);
        rl.close();
});




import readline from "readline"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Ingrese su mensaje: ", (nombre)=>{
    console.log(`\n===Ejercicio 4===\n`);
    const fraseIndexOf= nombre.indexOf("error");
    if(fraseIndexOf !== -1){
        console.log(`La palabra "error" se encuentra en la posición: ${fraseIndexOf}`);
    }
    else{
        console.log(`La palabra "error" no se encuentra en el mensaje.`);
    }
    rl.close();
});
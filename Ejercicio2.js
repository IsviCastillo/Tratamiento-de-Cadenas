import readline from "readline"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
rl.question("Ingrese su correo electrónico: ", (correo)=>{
    console.log(`\n===Ejercicio 2===\n`);
    const fraseMinuscula= correo.toLowerCase();
    const fraseIncludes= fraseMinuscula.includes("@gmail.com");
    console.log(`Su correo ingresado es ${fraseMinuscula} `);
    if(fraseIncludes){
        console.log("El correo pertenece al dominio @gmail.com, es válido ✅.");
    }
    else{
        console.log("El correo no pertenece al dominio @gmail.com , no es valido ❌.");
    }

    rl.close();

});
/*Ejercicio 2: Operaciones Matemáticas
Crea una función principal que reciba tres parámetros: dos valores numéricos y un callback.
Diseña la lógica para que el callback se encargue de realizar una operación matemática con esos dos números.
Asegúrate de que tu función principal sea capaz de manejar sumas, restas, multiplicaciones y divisiones
 dependiendo del callback que se le pase al invocarla.
Muestra el resultado final en la consola.
 */

function operaciones(a, b, callback){
    switch (callback){
        case "suma":
            console.log(a+b);
            break;
        case "resta":
            console.log(a-b);
            break;
        case "multiplicacion":
            console.log(a*b);
            break;
        case "division":
            console.log(a/b);
            break;
        default: 
            console.log("callback inválido");
    }
}

operaciones(3,2,"suma");
operaciones(3,2,"resta");
operaciones(3,2,"multiplicacion");
operaciones(3,2,"division");





//es un comentario en una sola linea 
/*
esto es un
comentario de
varias lineas
*/

//Fuciones: bloque de codigo que ejecuta una tarea especifica
//Estructura de una funcion 
function arbrito(tarjetas, silvato) {
    //la tarea de la funcion va entre las llaves 

    //1. saludar a los jugadores
    console.log("Buenas tardes: soy el arbrito del patido ");

    //2. Sacar una tarjeta roja a un jugador
    console.log("usted tiene la tarjeta "+ tarjetas);

    //3. sonido de silvato 
    console.log("el silvato suena" + silvato);

}

//creamos la variable tarjetas y  le asigamos un valor
let tarjetas = "roja";

//creamos la variable y  le asignamos una valor 
let silvato = "piiii!"

//llamar a la funcion y la pasamos la tarjeta 
arbrito(tarjetas);
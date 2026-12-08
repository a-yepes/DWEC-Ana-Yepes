/*Al menos tres métodos de Arrays. Un Map y Set para almacenar pistas. Se aplicará al menos una vez el operador spread. Se aplicará al menos una vez la desestructuración. 
Se usará Array.from para convertir claves o valores a un Array*/

//Para desbloquear ordenador: consultar pistas, ordenar numeros y poner el código correcto (3142)


// Creamos un array con las pistas del ordenador
const pistas = [
    { numero: 4, descripcion: "La puerta secundaria" },
    { numero: 1, descripcion: "El primer acceso" },
    { numero: 3, descripcion: "El panel de energia" },
    { numero: 2, descripcion: "El codigo principal" }
];


// filter() para seleccionar las pistas validas (devuelve array solo con los true). Hay que hacerlo con funcion para poner instrucciones a filter (pista sola no lo coge)
const pistasValidas = pistas.filter(function(pista) {
    return pista.numero > 0;
});

// map() para obtener solamente los numeros (crea un nuevo array)
const numeros = pistasValidas.map(function(pista) {
    return pista.numero;
});

// sort() para ordenar los numeros 
const numerosOrdenados = [...numeros].sort(function(a, b) { //spread para crear una copia del array antes de ordenarlo y asi no modificar el original
    return a - b; //para que vaya de menor a mayor
});

// find() para encontrar una pista concreta
const pistaPrincipal = pistas.find(function(pista) {
    return pista.descripcion === "El codigo principal";
});

/* Comprobacion
console.log("Pistas validas:", pistasValidas);
console.log("Numeros:", numeros);
console.log("Numeros ordenados:", numerosOrdenados);
console.log("Pista principal:", pistaPrincipal);*/


//MAP: para guardar las pistas del codigo (clave-valor). Controla el orden del codigo secreto
const mapaPistas = new Map([
    ["Primera posicion", 3],
    ["Segunda posicion", 1],
    ["Tercera posicion", 4],
    ["Cuarta posicion", 2]
]);

/*Comprobacion
console.log("Mapa de pistas:", mapaPistas);*/


//SET: para guardar las pistas descubiertas (guarda los valores sin repetirlos)
const pistasDescubiertas = new Set();

// Añadimos pistas al Set
pistasDescubiertas.add("El codigo tiene cuatro cifras");
pistasDescubiertas.add("No se repiten numeros");
pistasDescubiertas.add("El orden de los numeros importa");

/*Comprobación: intentamos añadir una pista repetida
pistasDescubiertas.add("No se repiten numeros");
console.log("Pistas descubiertas:", pistasDescubiertas);*/

//ARRAY.FROM(): convertimos las claves y los valores del map en array

// claves
const posiciones = Array.from(mapaPistas.keys()); //devuelve un array con las 4 posiciones

// valores
const valores = Array.from(mapaPistas.values()); //devuelve array con los numeros

/*Comprobacion
console.log("Posiciones:", posiciones);
console.log("Valores:", valores);*/

//DESESTRUCTURACION
const [primero, segundo, tercero, cuarto] = valores; //para separar los numeros
const codigoCorrecto = [primero, segundo, tercero, cuarto].join(""); //unimos los números para crear el codigo solución



// Seleccionamos los elementos HTML
const botonBuscar = document.getElementById("btnBuscar");
const botonComprobar = document.getElementById("btnComprobar");
const botonSiguienteSala = document.getElementById("btnSiguienteSala");

const informacion = document.getElementById("informacion");
const resultado = document.getElementById("resultado");
const codigo = document.getElementById("codigo");

// BOTON BUSCAR: Investigamos las pistas del ordenador
botonBuscar.addEventListener("click", function() {

    let texto = "MENSAJE ENCONTRADO EN EL ORDENADOR\n\n";

    texto = texto + "Mensaje para poder desbloquear el sistema.\n\n";

    texto = texto + "PISTA 1: El código tiene cuatro cifras.\n";
    texto = texto + "PISTA 2: Las cifras son: " + numerosOrdenados.join(", ") + ".\n";
    texto = texto + "PISTA 3: No se repite ningún número.\n";
    texto = texto + "PISTA 4: El orden de las cifras es muy importante.\n\n";

    texto = texto + "NOTA DEL CIENTÍFICO:\n";
    texto = texto + "Por si algún día se me olvida: he guardado las posiciones del código en el sistema:\n\n";

    for (let i = 0; i < posiciones.length; i++) {
        texto = texto + posiciones[i] + ": " + valores[i] + "\n";
    }

    texto = texto + "\nDescifra el código para desbloquear el ordenador.";

    informacion.textContent = texto;

});

// BOTON COMPROBAR: Comprobamos el codigo de acceso
botonComprobar.addEventListener("click", function() {

    // Cogemos el codigo introducido por el jugador
    const respuesta = codigo.value;

    // Comprobamos que ha escrito algo
    if (respuesta === "") {
        resultado.textContent = "Debes introducir un código.";
         // Ocultamos el botón de siguiente sala
        botonSiguienteSala.style.display = "none";

    } else if (respuesta === codigoCorrecto) {
        resultado.textContent = "¡Correcto! Has desbloqueado el ordenador. Puedes pasar a la siguiente sala.";
         // Mostramos el botón para pasar a la siguiente sala
        botonSiguienteSala.style.display = "inline";

    } else {
        resultado.textContent = "Código incorrecto. Sigue investigando las pistas.";
         // Ocultamos el botón de siguiente sala
        botonSiguienteSala.style.display = "none";

    }

});
// BOTON SIGUIENTE SALA: Al pulsar el nuevo botón, vamos a la siguiente sala
botonSiguienteSala.addEventListener("click", function() {
    window.location.href = "sala3.html";
});




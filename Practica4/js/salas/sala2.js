/*Al menos tres métodos de Arrays. Un Map y Set para almacenar pistas. Se aplicará al menos una vez el operador spread. Se aplicará al menos una vez la desestructuración. 
Se usará Array.from para convertir claves o valores a un Array*/

//Para desbloquear ordenador: consultar pistas, ordenar numeros y poner el código correcto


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

// Mostramos los resultados
console.log("Pistas validas:", pistasValidas);
console.log("Numeros:", numeros);
console.log("Numeros ordenados:", numerosOrdenados);
console.log("Pista principal:", pistaPrincipal);


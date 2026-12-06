/*clase con herencia, propiedades o metodos privados y estaticos.Todas las clases se guardarán en modulos y se importaran.*/

// Importamos las clases 
import { Cientifico } from "../clases/Cientifico.js";
import { Seguridad } from "../clases/Seguridad.js";

// Seleccionamos los elementos HTML
const botonInvestigar = document.getElementById("btnInvestigar");
const botonComprobar = document.getElementById("btnComprobar");

const informacion = document.getElementById("informacion");
const resultado = document.getElementById("resultado");
const codigo = document.getElementById("codigo");



// Creamos un objeto de la clase Cientifico
const cientifico = new Cientifico("Victor", 45, 3);

// Creamos un objeto de la clase Seguridad
const seguridad = new Seguridad("Victor", 45, 3, "LABORATORIO");

/*COMPROBACIONES
// que Seguridad hereda de Cientifico
console.log(seguridad instanceof Cientifico); // devuelve true

// el método estático de Cientifico
console.log(Cientifico.comprobarAcceso(3)); // devuelve true

// el método estático de Seguridad
console.log(Seguridad.mostrarTipoAcceso());*/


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

let cientifico;
let seguridad;

// Intentamos crear los objetos de las clases
try {
  // Creamos un objeto de la clase Cientifico
  cientifico = new Cientifico("Victor", 45, 3);

  // Creamos un objeto de la clase Seguridad
  seguridad = new Seguridad("Victor", 45, 3, "LABORATORIO");

  console.log("Los objetos se han creado correctamente.");
} catch (error) {
  // Capturamos posibles errores al crear los objetos
  console.error("Error al crear los objetos:", error);
} finally {
  // Se ejecuta siempre
  console.log("Proceso de creación de objetos finalizado.");
}

/*COMPROBACIONES
// que Seguridad hereda de Cientifico
console.log(seguridad instanceof Cientifico); // devuelve true

// el método estático de Cientifico
console.log(Cientifico.comprobarAcceso(3)); // devuelve true

// el método estático de Seguridad
console.log(Seguridad.mostrarTipoAcceso());*/

// BOTON INVESTIGAR: Consultar la información del científico
botonInvestigar.addEventListener("click", function () {
  informacion.textContent =
    cientifico.mostrarInformacion() +
    "\n\n" +
    Seguridad.mostrarTipoAcceso() +
    "\n\n" +
    "El sistema necesita un código de seguridad para abrir la puerta.\n\n" +
    // Pista para descubrir el código secreto
    "PISTA: Es el lugar donde Victor realiza sus experimentos.";
});

// BOTON COMPROBAR: Verificar el código de seguridad
botonComprobar.addEventListener("click", function () {
  // Obtenemos el código introducido por el jugador
  const respuesta = codigo.value.toUpperCase();

  // Comprobamos que el jugador ha escrito algo
  if (respuesta === "") {
    resultado.textContent = "Debes introducir el código de seguridad.";
  } else if (
    seguridad.comprobarCodigo(respuesta) &&
    Cientifico.comprobarAcceso(3)
  ) {
    resultado.textContent =
      "¡ENHORABUENA! Has desbloqueado la puerta y has escapado del laboratorio.";
  } else {
    resultado.textContent = "Código incorrecto. La puerta continúa bloqueada.";
  }
});

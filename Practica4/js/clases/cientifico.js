export class Cientifico {
  // Propiedad privada
  #nivelAcceso;

  // Constructor
  constructor(nombre, edad, nivelAcceso) {
    this.nombre = nombre;
    this.edad = edad;
    this.#nivelAcceso = nivelAcceso;
  }

  // Método
  mostrarInformacion() {
    return `Nombre: ${this.nombre}, Edad: ${this.edad},Nivel de acceso: ${this.#nivelAcceso}`; //puede usar nivel de acceso porque estamos dentro de la propia clase
  }

  // Método estático (pertenece a la clase, no a los objetos)
  static comprobarAcceso(nivel) {
    return nivel >= 3;
  }
}
/*Comprobaciones: metodo estatico se llama sobre la clase, sin crear objeto: Cientifico.comprobarAcceso(4); 
const ana = new Cientifico("Ana", 34, 4);
ana.comprobarAcceso(4); // TypeError: ana.comprobarAcceso is not a function*/

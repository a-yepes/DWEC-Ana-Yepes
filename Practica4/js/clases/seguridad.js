import { Cientifico } from "../cientifico.js"; //para usar la clase cientifico

// Creamos la clase Seguridad, que hereda de Cientifico
export class Seguridad extends Cientifico {

    // Propiedad 
    #codigoSeguridad;

    // Constructor 
    constructor(nombre, edad, nivelAcceso, codigoSeguridad) {

        // Llamamos al constructor de la clase padre (cientifico)
        super(nombre, edad, nivelAcceso);

        this.#codigoSeguridad = codigoSeguridad;
    }

    // Método 
    comprobarCodigo(codigo) {
        return this.#codigoSeguridad === codigo;
    }

    // Método estático 
    static mostrarTipoAcceso() {
        return "Acceso de seguridad del laboratorio";
    }

}
/*Comprobacion: Seguridad.mostrarTipoAcceso(); //se utiliza desde la clase sin crear objeto*/

import { Nodo } from "./Nodo-d1.js";

//mc-2.2-d1
export class ListaEnlazada{
    constructor(){
        this.cabeza = null
        this.cola = null
        this.tamanio = 0
    }

    //mc-2.3-d1
    agregarAlFinal(dato){

        const nuevoNodo = new Nodo(dato)
        if(!this.cabeza){
            this.cabeza = nuevoNodo
            this.cola = nuevoNodo
        }else{// pregunta: si this.cola no tiene la porpiedad siguiente por que JS lo asume
            this.cola.siguiente = nuevoNodo
            this.cola = nuevoNodo
        }  
        this.tamanio++  
    }

    agregarAlInicio(dato){
        const nuevoNodo = new Nodo(dato)

        if(!this.cabeza){
            this.cabeza = nuevoNodo
            this.cola = nuevoNodo
        }else{
            nuevoNodo.siguiente = this.cabeza
            this.cabeza = nuevoNodo
        }
            this.tamanio++
    }

    //mc-2.4-d1
    recorrer(callback){
        let actual = this.cabeza

        while(actual !== null){
            callback(actual.dato)
            actual = actual.siguiente
        }
    }

    aArreglo(){
        let elementos = []        
        this.recorrer((dato) => elementos.push(dato))

        return elementos
    }    

    //mc-2.5-d1
    estaVacia(){
        return this.cabeza === null
    }

    obtenerTamanio(){
        return this.tamanio
    }

    //mc-3.1-d1
    buscar(condicion){
        let actual = this.cabeza
        while(actual !== null){
            if(condicion(actual.dato)){
                return actual.dato
            }
            actual = actual.siguiente
        }
        return null
    }    

    //mc-3.2-d2
    insertarDespuesDe(condicion, dato){
        if(typeof condicion !==  "function") return false

        let nuevoNodo = new Nodo(dato)
        let actual = this.cabeza

        while(actual !== null){
            if(condicion(actual.dato)){

                nuevoNodo.siguiente = actual.siguiente
                actual.siguiente = nuevoNodo

                if(actual === this.cola) this.cola = nuevoNodo
    
                this.tamanio++
                return true
            }
            actual = actual.siguiente
        }
        return false
    }

    //mc-3.3-d1
    eliminar(condicion) {
    if (typeof condicion !== "function") return null;

    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (actual === this.cabeza) {
          this.cabeza = actual.siguiente;
          if (actual === this.cola) {
            this.cola = null;
          }
        } else {
          anterior.siguiente = actual.siguiente;
          if (actual === this.cola) {
            this.cola = anterior;
          }
        }

        this.tamanio--;
        return actual.dato;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }
  //mc-11.1-d3
  // 1a. Tamaño recursivo
  tamanioRecursivo() {
    const contarDesde = (nodo) => {
      if (nodo === null) return 0;
      return 1 + contarDesde(nodo.siguiente);
    };
    return contarDesde(this.cabeza);
  }

  // 1b. Costo total recursivo
  costoTotalRecursivo() {
    const sumarDesde = (nodo) => {
      if (nodo === null) return 0;
      const costoActual = typeof nodo.dato?.costo === "number" ? nodo.dato.costo : 0;
      return costoActual + sumarDesde(nodo.siguiente);
    };
    return sumarDesde(this.cabeza);
  }

  // 1c. Búsqueda recursiva
  buscarRecursivo(condicion) {
    if (typeof condicion !== "function") return null;

    const buscarDesde = (nodo) => {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return buscarDesde(nodo.siguiente);
    };

    return buscarDesde(this.cabeza);
  }

  // 2. Imprimir del más reciente al más antiguo usando el call stack
  imprimirAlReves() {
    const imprimirDesde = (nodo) => {
      if (nodo === null) return;
      imprimirDesde(nodo.siguiente);
      console.log(nodo.dato);
    };
    imprimirDesde(this.cabeza);
  }
}

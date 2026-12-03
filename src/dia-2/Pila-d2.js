import { Nodo } from "../dia-1/Nodo-d1.js"

//mc-7.1-d2
export class Pila {
  constructor() {
    this.tope = null;
    this._tamanio = 0;
  }

  // O(1)
  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this._tamanio++;
  }

  // O(1)
  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const datoEliminado = this.tope.dato;
    this.tope = this.tope.siguiente;
    this._tamanio--;
    return datoEliminado;
  }

  // O(1)
  verTope() {
    return this.estaVacia() ? null : this.tope.dato;
  }

  // O(1)
  estaVacia() {
    return this.tope === null;
  }

  // O(1)
  tamanio() {
    return this._tamanio;
  }

  // Método auxiliar para visualizar el estado en las pruebas (de tope a base)
  aArreglo() {
    const elementos = [];
    let actual = this.tope;
    while (actual !== null) {
      elementos.push(actual.dato);
      actual = actual.siguiente;
    }
    return elementos;
  }
}
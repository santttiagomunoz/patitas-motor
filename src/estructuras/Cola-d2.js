import {Nodo} from "../estructuras/Nodo-d1.js"

//mc-5.2-d2
export class Cola{
    constructor(){
        this.frente = null
        this.final = null
        this._tamanio = 0
    }

    encolar(dato){
        let nuevoNodo = new Nodo(dato)

        if(this.frente == null && this.final == null){
            this.frente = nuevoNodo
            this.final = nuevoNodo
            
        }else{
            this.final.siguiente = nuevoNodo  
            this.final = nuevoNodo          
        } 

        this._tamanio++

    }

    desencolar(){
        if(this.frente == null && this.final == null) return null

        const datoExtraido = this.frente.dato

        this.frente = this.frente.siguiente

        this._tamanio--

        if(this.frente === null){
            this.final = null
        }

        return datoExtraido
    }

    verFrente(){
        return this.frente ? this.frente.dato : null
    }

    estaVacia(){
        return this.frente === null && this.final === null && this._tamanio === 0 
    }

    tamanio(){
        return this._tamanio
    }
}

//mc-5.3-d2
// let cola = new Cola()
// cola.encolar('2')

// console.log(cola.desencolar())
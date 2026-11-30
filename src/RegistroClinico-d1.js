import { ListaEnlazada } from "./ListaEnlazada-d1.js"

export class RegistroClinico{
    constructor(){
        this.historiales = new Map()
    }

    registrarAtencion(mascota, atencion){
        if(!this.historiales.has(mascota)){
            this.historiales.set(mascota, new ListaEnlazada())
        }
        const historial = this.historiales.get(mascota)
        historial.agregarAlFinal(atencion)
    }
}
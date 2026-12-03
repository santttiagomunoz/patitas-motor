import { ListaEnlazada } from "../estructuras/ListaEnlazada-d1.js"

//mc-4.1-d1
export class RegistroClinico {
    constructor() {
        this.historiales = new Map()
    }
    //mc-4.2-d1
    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada())
        }
        const historial = this.historiales.get(mascota)
        historial.agregarAlFinal(atencion)
    }

    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) ?? null;
    }
}
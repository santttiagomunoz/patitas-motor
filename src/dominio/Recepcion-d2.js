
export class Recepcion {
    constructor(urgencias, generales) {
        this.urgencias = urgencias
        this.generales = generales
    }

    registrarLlegada(turno) {

        if (turno.tipo.toLowerCase() === 'urgencia') {
            this.urgencias.encolar(turno)
        } else if (turno.tipo.toLowerCase() === 'general') {
            this.generales.encolar(turno)
        }

    }

    llamarSiguiente() {

        if (!this.urgencias.estaVacia()) {

            return this.urgencias.desencolar()

        } else if (!this.generales.estaVacia()) {

            return this.generales.desencolar()
        }
        return null
    }

    hayTurnosPendientes() {
        return !this.urgencias.estaVacia() || !this.generales.estaVacia();
    }

}

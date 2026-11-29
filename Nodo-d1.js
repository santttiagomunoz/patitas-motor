export class Nodo{
    constructor(dato){
        this.dato = dato
        this.siguiente = null
    }
}

const n1 = new Nodo({fecha: "02/02", motivo: "Vacunacion anual", veterinario: "Dra. Rios", costo: 85000})
const n2 = new Nodo({fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gomez", costo: 40000})
const n3 = new Nodo({fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Rios", costo: 150000})

n1.siguiente = n2
n2.siguiente = n3

const cabeza = n1

let actual = cabeza

let total = 0
let acc = 0
while(actual !== null){
    acc++
    total += actual.dato.costo
    //console.log(`nodo ${acc}`, actual)
    actual = actual.siguiente
}
//console.log("Costo total:", total)
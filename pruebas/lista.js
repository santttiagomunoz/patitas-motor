import { ListaEnlazada } from "../src/estructuras/ListaEnlazada-d1.js"

//mc-2.6-d1
const lista1 = new ListaEnlazada()
const lista2 = new ListaEnlazada()

function probarCasosAlAgregarAlFinal(lista){

    const elementos = ["A", "B", "C"]    
    let acc = 0
    for (const elemento of elementos) {
        
        lista.agregarAlFinal(elemento)
        console.log(`elemento agregado ${elemento}`)
        console.log(`resultado de insercion al final ${acc + 1}:`, lista)
        acc++
    }
   
    return lista
}
function probarCasosAlAgregarAlInicio(lista){

    const elementos = ["A", "B", "C"]    
    let acc = 0
    for (const elemento of elementos) {
        
        lista.agregarAlInicio(elemento)
        console.log(`elemento agregado ${elemento}`)
        console.log(`resultado de insercion al Inicio ${acc + 1}:`, lista)
        acc++
    }
   
    return lista
}
// console.log("------------------Casos al insertar al final")
// console.log(probarCasosAlAgregarAlFinal(lista1))

// console.log("------------------Casos al insertar al Inicio")
// console.log(probarCasosAlAgregarAlInicio(lista2))


//mc-3.4-d1 y mc-3.5-d1
//----------------- PRUEBAS 
//1- eliminar en una lista vacia
const vacia = new ListaEnlazada();
console.log("Eliminado:", vacia.eliminar(d => d === "A")); // null
verificarEstado(vacia, "1. Eliminar en lista vacía");
// { cabeza: null, cola: null, tamanio: 0 }

//2- eliminar el unico nodo
const unNodo = new ListaEnlazada();
unNodo.agregarAlFinal("A");
console.log("Eliminado:", unNodo.eliminar(d => d === "A")); // "A"
// { cabeza: null, cola: null, tamanio: 0 }

//3- eliminar la cabeza (A en A -> B -> C)
const casoCabeza = new ListaEnlazada();
casoCabeza.agregarAlFinal("A")
casoCabeza.agregarAlFinal("B")
casoCabeza.agregarAlFinal("C")

console.log("Eliminado:", casoCabeza.eliminar(d => d === "A")); // "A"
// { cabeza: "B", cola: "C", tamanio: 2 }

//4- eliminar la cola (C en A -> B -> C)
const casoCola = new ListaEnlazada();
casoCola.agregarAlFinal("A")
casoCola.agregarAlFinal("B")
casoCola.agregarAlFinal("C")
console.log("Eliminado:", casoCola.eliminar(d => d === "C")); // "C"
verificarEstado(casoCola, "4. Eliminar la cola");
// { cabeza: "A", cola: "B", tamanio: 2 }

//5- eliminar algo que no exista (Z en A -> B -> C)
const casoInexistente = new ListaEnlazada();
casoInexistente.agregarAlFinal("A")
casoInexistente.agregarAlFinal("B")
casoInexistente.agregarAlFinal("C")
console.log("Eliminado:", casoInexistente.eliminar(d => d === "Z")); // null
verificarEstado(casoInexistente, "5. Eliminar algo que no existe");
// { cabeza: "A", cola: "C", tamanio: 3 }

//6- insertar despues de la cola (D en A -> B -> C)
const casoDespuesCola = new ListaEnlazada();
casoDespuesCola.agregarAlFinal("A")
casoDespuesCola.agregarAlFinal("B")
casoDespuesCola.agregarAlFinal("C")
console.log("Insertado:", casoDespuesCola.insertarDespuesDe(d => d === "C", "D")); // true
verificarEstado(casoDespuesCola, "6. Insertar después de la cola");
// { cabeza: "A", cola: "D", tamanio: 4 }
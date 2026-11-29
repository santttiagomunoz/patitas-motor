import { ListaEnlazada } from "../ListaEnlazada-d1.js"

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
console.log("------------------Casos al insertar al final")
console.log(probarCasosAlAgregarAlFinal(lista1))

console.log("------------------Casos al insertar al Inicio")
console.log(probarCasosAlAgregarAlInicio(lista2))


import {Cola} from '../src/estructuras/Cola-d2.js'

//mc-5.4-d2
const objetos = [{
    mascota: "pepe",
    tutor: "Pr Juan",
    horaLlegada: "2:00 pm",
    motivo: "juego rapido"    
}, {
    mascota: "dante",
    tutor: "Pra diana",
    horaLlegada: "3:00 pm",
    motivo: "hidratacion"    
}, {
    mascota: "caronte",
    tutor: "Pr josua",
    horaLlegada: "1:00 pm",
    motivo: "caminata"    
}, {
    mascota: "cancer",
    tutor: "Pra adriana",
    horaLlegada: "10:00 am",
    motivo: "banio"    
}, {
    mascota: "princesa",
    tutor: "Pr jorge",
    horaLlegada: "5:00 pm",
    motivo: "caminata"    
}]


function pruebasDeCola(objetos){

    const cola = new Cola()
    for (const objeto of objetos) {


        if(cola.frente === null && cola.final === null)console.log("Esta vacia la cola antes de encolar?: ", cola.estaVacia())
        
        if(!cola.estaVacia() && cola._tamanio === 1) console.log("Esta vacia la cola despues de encolar?: ", cola.estaVacia());

        cola.encolar(objeto)
        
              
    }

    console.log("tamanio de la cola despues de encolar todo: ", cola.tamanio())  
    console.log("frente: ", cola.verFrente())

    console.log("--------------- Desencolar")

    for (let i = 0; i < 5; i++) {
        let elementoExtraido = cola.desencolar()   
        console.log("Elemento extraido: ", elementoExtraido)
        console.log("tamanio: ", cola._tamanio)
        console.log("Frente: ", cola.verFrente());
        console.log("------------------")
             
    }

    console.log("tamanio de la cola despues se desencolar todo: ", cola.tamanio())  
    console.log("Esta vacia: ", cola.estaVacia())
    console.log("Frente: ", cola.frente)
    console.log("Cola: ", cola.final)
    console.log("llamar a desencolar depues de la que la cola esta vacia: ", cola.desencolar())

}

console.log(pruebasDeCola(objetos))

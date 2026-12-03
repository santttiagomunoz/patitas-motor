import { ListaEnlazada } from "../src/estructuras/ListaEnlazada.js";
import { Cola } from "../src/estructuras/Cola.js";
import { Pila } from "../src/estructuras/Pila.js";
import { Recepcion } from "../src/dominio/Recepcion.js";
import { RegistroClinico } from "../src/dominio/RegistroClinico.js";
import { Editor } from "../src/dominio/Editor.js";
import { catalogo, buscarServicio, rutaDeServicio, precioPaquete } from "../src/dominio/catalogo.js";

let fallas = 0;

function verificar(nombrePrueba, condicion) {
  if (condicion) {
    console.log(`OK    - ${nombrePrueba}`);
  } else {
    console.log(`FALLA - ${nombrePrueba}`);
    fallas++;
  }
}

// --- ListaEnlazada: caso normal y caso borde ---
const listaVacia = new ListaEnlazada();
verificar("ListaEnlazada [borde - vacía]: estaVacia() es true y eliminar() retorna null", listaVacia.estaVacia() && listaVacia.eliminar((x) => x === 1) === null);

const lista = new ListaEnlazada();
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlInicio("Inicio");
lista.eliminar((x) => x === "B");
verificar("ListaEnlazada [normal]: orden ['Inicio', 'A'] y tamaño 2", JSON.stringify(lista.aArreglo()) === JSON.stringify(["Inicio", "A"]) && lista.obtenerTamanio() === 2);

// --- Cola: caso normal y caso borde ---
const colaVacia = new Cola();
verificar("Cola [borde - vacía]: desencolar() retorna null y verFrente() es null", colaVacia.desencolar() === null && colaVacia.verFrente() === null);

const cola = new Cola();
cola.encolar("Turno 1");
cola.encolar("Turno 2");
const primero = cola.desencolar();
const segundo = cola.desencolar();
verificar("Cola [normal - FIFO y vaciado total]: sale Turno 1 luego Turno 2 y final queda en null", primero === "Turno 1" && segundo === "Turno 2" && cola.estaVacia() && cola.final === null);

// --- Pila: caso normal y caso borde ---
const pilaVacia = new Pila();
verificar("Pila [borde - vacía]: desapilar() retorna null y verTope() es null", pilaVacia.desapilar() === null && pilaVacia.verTope() === null);

const pila = new Pila();
pila.apilar("Acción 1");
pila.apilar("Acción 2");
verificar("Pila [normal - LIFO]: verTope() es 'Acción 2' y desapilar() devuelve 'Acción 2'", pila.verTope() === "Acción 2" && pila.desapilar() === "Acción 2" && pila.tamanio() === 1);

// --- Integración dominio: Recepcion, Editor y catálogo recursivo ---
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
verificar("Recepcion [normal]: urgencia pasa antes que general", recepcion.llamarSiguiente().mascota === "Luna");

const registro = new RegistroClinico();
const editor = new Editor(registro);
const at1 = { motivo: "Vacuna", costo: 50000 };
const at2 = { motivo: "Control", costo: 30000 };
editor.agregar("Mía", at1);
editor.agregar("Mía", at2);
editor.deshacer();
editor.agregar("Mía", { motivo: "Nueva acción", costo: 40000 });
verificar("Editor [borde]: nueva acción limpia pilaRehacer", editor.rehacer() === false && registro.obtenerHistorial("Mía").obtenerTamanio() === 2);

verificar("Catálogo [borde - inexistente]: buscarServicio retorna null y rutaDeServicio retorna null", buscarServicio(catalogo, "NoExiste") === null && rutaDeServicio(catalogo, "NoExiste") === null);
verificar("Catálogo [normal]: ruta de 'Gata' y precioPaquete de 'Cirugías'", JSON.stringify(rutaDeServicio(catalogo, "Gata")) === JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"]) && precioPaquete(catalogo.subcategorias[1]) === 702000);

console.log(`\nResumen pruebas: ${fallas === 0 ? "TODAS OK" : `${fallas} FALLA(S)`}`);
if (fallas > 0) {
  process.exit(1);
}
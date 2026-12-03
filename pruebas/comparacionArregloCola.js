import { performance } from "node:perf_hooks";
import { Cola } from "../src/estructuras/Cola-d2.js";

function generarTurnos(cantidad = 100000) {
  const mascotas = ["Lola", "Toby", "Mía", "Max", "Luna", "Rocky"];
  const tutores = ["Valentina", "Carlos", "Sofía", "Andrés", "Camila", "Mateo"];
  const motivos = ["Vacunación", "Control general", "Desparasitación", "Consulta dermatológica"];
  const turnos = new Array(cantidad);

  for (let i = 0; i < cantidad; i++) {
    turnos[i] = {
      mascota: `${mascotas[i % mascotas.length]} #${i + 1}`,
      tutor: tutores[i % tutores.length],
      horaLlegada: "08:00",
      motivo: motivos[i % motivos.length],
    };
  }

  return turnos;
}

function medirColaNodos(turnos) {
  const cola = new Cola();

  const inicioEncolar = performance.now();
  for (let i = 0; i < turnos.length; i++) {
    cola.encolar(turnos[i]);
  }
  const finEncolar = performance.now();

  const inicioDesencolar = performance.now();
  while (!cola.estaVacia()) {
    cola.desencolar();
  }
  const finDesencolar = performance.now();

  const encolarMs = finEncolar - inicioEncolar;
  const desencolarMs = finDesencolar - inicioDesencolar;

  return {
    encolarMs: Number(encolarMs.toFixed(3)),
    desencolarMs: Number(desencolarMs.toFixed(3)),
    totalMs: Number((encolarMs + desencolarMs).toFixed(3)),
  };
}

function medirArregloPushShift(turnos) {
  const fila = [];

  const inicioEncolar = performance.now();
  for (let i = 0; i < turnos.length; i++) {
    fila.push(turnos[i]);
  }
  const finEncolar = performance.now();

  const inicioDesencolar = performance.now();
  while (fila.length > 0) {
    fila.shift();
  }
  const finDesencolar = performance.now();

  const encolarMs = finEncolar - inicioEncolar;
  const desencolarMs = finDesencolar - inicioDesencolar;

  return {
    encolarMs: Number(encolarMs.toFixed(3)),
    desencolarMs: Number(desencolarMs.toFixed(3)),
    totalMs: Number((encolarMs + desencolarMs).toFixed(3)),
  };
}

const cantidad = 100000;
const turnos100k = generarTurnos(cantidad);

// Pequeño warm-up para estabilizar el motor V8
medirColaNodos(turnos100k.slice(0, 1000));
medirArregloPushShift(turnos100k.slice(0, 1000));

const resCola = medirColaNodos(turnos100k);
const resArray = medirArregloPushShift(turnos100k);

console.table([
  { estructura: "Cola (Nodos)", ...resCola },
  { estructura: "Array (push / shift)", ...resArray },
]);
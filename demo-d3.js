import {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} from "./src/dominio/catalogo-d3.js";
import { Recepcion } from "./src/dominio/Recepcion-d2.js";
import { RegistroClinico } from "./src/dominio/RegistroClinico-d1.js";
import { Editor } from "./src/dominio/Editor-d2.js";
import { Cola } from "./src/estructuras/Cola-d2.js";

const DURACION_CONSULTA_MIN = 20;

const turnosSabado = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", veterinario: "Dr. Gómez", costo: 60000 },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", veterinario: "Dra. Ríos", costo: 50000 },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", veterinario: "Dra. Ríos", costo: 140000 },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", veterinario: "Dr. Gómez", costo: 30000 },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", veterinario: "Dra. Ríos", costo: 110000 },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 45000 },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 160000 },
];

function horaAMinutos(horaTexto) {
  const [h, m] = horaTexto.split(":").map(Number);
  return h * 60 + m;
}

function minutosAHora(totalMin) {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

function llamarSiguienteSeguro(recepcion, minutoActual) {
  if (!recepcion.hayTurnosPendientes()) {
    console.log(`[${minutosAHora(minutoActual)}] Sala vacía: no hay turnos pendientes por llamar.`);
    return null;
  }
  return recepcion.llamarSiguiente();
}

console.log("========================================");
console.log("       MOTOR PATITAS v1.0 — DEMO        ");
console.log("========================================");

// 1. Catálogo de servicios con su jerarquía
console.log("\n--- 1. Catálogo de servicios y jerarquía ---");
console.log(`Total de servicios: ${contarServicios(catalogo)} | Profundidad máxima: ${profundidad(catalogo)} niveles`);
listarCatalogo(catalogo);

// 2. Simulación de la mañana con urgencias
console.log("\n--- 2. Simulación de la mañana con urgencias ---");
const colaUrgencias = new Cola()
const colaGenerales = new Cola()
const recepcion = new Recepcion(colaUrgencias, colaGenerales);
const registro = new RegistroClinico();
const editor = new Editor(registro);

const ordenados = [...turnosSabado].sort((a, b) => horaAMinutos(a.hora) - horaAMinutos(b.hora));
let idxLlegada = 0;
let minutoActual = horaAMinutos("8:00");
let horaLibreMin = horaAMinutos("8:00");
const atendidos = [];

while (atendidos.length < ordenados.length) {
  while (idxLlegada < ordenados.length && horaAMinutos(ordenados[idxLlegada].hora) <= minutoActual) {
    recepcion.registrarLlegada(ordenados[idxLlegada]);
    idxLlegada++;
  }

  if (minutoActual >= horaLibreMin) {
    const turno = llamarSiguienteSeguro(recepcion, minutoActual);
    if (turno) {
      const esperaMin = minutoActual - horaAMinutos(turno.hora);
      const horaAtencion = minutosAHora(minutoActual);
      const horaFinMin = minutoActual + DURACION_CONSULTA_MIN;

      atendidos.push({
        orden: atendidos.length + 1,
        mascota: turno.mascota,
        tipo: turno.tipo,
        llegada: turno.hora,
        atencion: horaAtencion,
        fin: minutosAHora(horaFinMin),
        esperaMin,
      });

      editor.agregar(turno.mascota, {
        fecha: "Sábado",
        hora: horaAtencion,
        motivo: turno.motivo,
        veterinario: turno.veterinario,
        costo: turno.costo,
      });

      horaLibreMin = horaFinMin;
    }
  }

  if (!recepcion.hayTurnosPendientes() && idxLlegada < ordenados.length && minutoActual < horaAMinutos(ordenados[idxLlegada].hora)) {
    minutoActual = horaAMinutos(ordenados[idxLlegada].hora);
  } else {
    minutoActual++;
  }
}

for (const item of atendidos) {
  console.log(
    `#${item.orden} ${item.mascota} (${item.tipo}) | Llegada: ${item.llegada} | Inicio: ${item.atencion} | Fin: ${item.fin} | Espera: ${item.esperaMin} min`
  );
}
llamarSiguienteSeguro(new Recepcion(colaUrgencias,colaGenerales), horaAMinutos("10:30"));

// 3. Corrección con deshacer y rehacer
console.log("\n--- 3. Corrección con deshacer y rehacer ---");
const registroErroneo = {
  fecha: "Sábado",
  hora: "10:25",
  motivo: "Curación de urgencia (error de mascota)",
  veterinario: "Dra. Ríos",
  costo: 95000,
};
editor.agregar("Max", registroErroneo);
console.log("Error registrado en Max -> total atenciones Max:", registro.obtenerHistorial("Max").obtenerTamanio());

editor.deshacer();
console.log("Tras deshacer() -> total atenciones Max:", registro.obtenerHistorial("Max").obtenerTamanio());

const registroCorrecto = {
  fecha: "Sábado",
  hora: "10:25",
  motivo: "Curación de urgencia",
  veterinario: "Dra. Ríos",
  costo: 95000,
};
editor.agregar("Luna", registroCorrecto);
console.log("Registrado en Luna -> rehacer() tras nueva acción:", editor.rehacer());

// 4. Historiales finales
console.log("\n--- 4. Historiales clínicos finales ---");
for (const [mascota, lista] of registro.historiales.entries()) {
  const atenciones = lista.aArreglo();
  const costoTotal = atenciones.reduce((acc, a) => acc + a.costo, 0);
  console.log(`\n${mascota} (${atenciones.length} atenciones | Total: $${costoTotal.toLocaleString("es-CO")}):`);
  for (const at of atenciones) {
    console.log(`  - [${at.hora}] ${at.motivo} (${at.veterinario}) - $${at.costo.toLocaleString("es-CO")}`);
  }
}

// 5. Búsqueda de un servicio con su ruta y precio de paquete
console.log("\n--- 5. Búsqueda de servicio, ruta y precio de paquete ---");
const objetivo = "Gata";
const servicioEncontrado = buscarServicio(catalogo, objetivo);
const ruta = rutaDeServicio(catalogo, objetivo);
const categoriaCirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");

console.log("Servicio encontrado:", servicioEncontrado);
console.log("Ruta:", ruta ? ruta.join(" › ") : "No encontrado");
console.log(
  `Paquete "${categoriaCirugias.nombre}" (10% dto. final): $${precioPaquete(categoriaCirugias).toLocaleString("es-CO")}`
);
import { Recepcion } from "./Recepcion-d2.js";
import { RegistroClinico } from "../dia-1/RegistroClinico-d1.js";
import { Editor } from "./Editor-d2.js";
import {Cola} from "./Cola-d2.js"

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

export function horaAMinutos(horaTexto) {
  const [horas, minutos] = horaTexto.split(":").map(Number);
  return horas * 60 + minutos;
}

export function minutosAHora(totalMinutos) {
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;
  return `${horas}:${String(minutos).padStart(2, "0")}`;
}

export function llamarSiguienteSeguro(recepcion, minutoActual) {
  if (
    (!recepcion.urgencias || recepcion.urgencias.estaVacia()) &&
    (!recepcion.generales || recepcion.generales.estaVacia())
  ) {
    console.log(`[${minutosAHora(minutoActual)}] Aviso: Sala vacía — no hay turnos pendientes por llamar.`);
    return null;
  }
  return recepcion.llamarSiguiente();
}

export function simularManiana(turnos = turnosSabado) {
  const colaUrgencias = new Cola()
  const colaGenerales = new Cola()

  const recepcion = new Recepcion(colaUrgencias, colaGenerales);
  const registro = new RegistroClinico();
  const editor = new Editor(registro);

  const ordenados = [...turnos].sort((a, b) => horaAMinutos(a.hora) - horaAMinutos(b.hora));

  let idxLlegada = 0;
  let horaLibreMin = horaAMinutos("8:00");
  let minutoActual = horaAMinutos("8:00");
  const atendidos = [];

  while (atendidos.length < ordenados.length) {
    // 1. Registrar llegadas hasta el minuto actual
    while (
      idxLlegada < ordenados.length &&
      horaAMinutos(ordenados[idxLlegada].hora) <= minutoActual
    ) {
      recepcion.registrarLlegada(ordenados[idxLlegada]);
      idxLlegada++;
    }

    // 2. Si el consultorio está libre, intentar llamar al siguiente
    if (minutoActual >= horaLibreMin) {
      const turno = llamarSiguienteSeguro(recepcion, minutoActual);

      if (turno) {
        const llegadaMin = horaAMinutos(turno.hora);
        const esperaMin = minutoActual - llegadaMin;
        const horaAtencionTexto = minutosAHora(minutoActual);
        const horaFinMin = minutoActual + DURACION_CONSULTA_MIN;

        const detalleAtencion = {
          orden: atendidos.length + 1,
          mascota: turno.mascota,
          tipo: turno.tipo,
          horaLlegada: turno.hora,
          horaAtencion: horaAtencionTexto,
          horaFin: minutosAHora(horaFinMin),
          minutosEspera: esperaMin,
        };

        atendidos.push(detalleAtencion);

        // Registrar atención terminada en el historial vía Editor
        editor.agregar(turno.mascota, {
          fecha: "Sábado 08:00+",
          hora: horaAtencionTexto,
          motivo: turno.motivo,
          veterinario: turno.veterinario,
          costo: turno.costo,
        });

        horaLibreMin = horaFinMin;
      }
    }

    // Avanzar al siguiente evento relevante o minuto a minuto
    if (
      recepcion.urgencias.estaVacia() &&
      recepcion.generales.estaVacia() &&
      idxLlegada < ordenados.length &&
      minutoActual < horaAMinutos(ordenados[idxLlegada].hora)
    ) {
      minutoActual = horaAMinutos(ordenados[idxLlegada].hora);
    } else {
      minutoActual++;
    }
  }

  // 3. Simulación de error de recepcionista y corrección con deshacer()
  const atencionError = {
    fecha: "Sábado",
    hora: "10:25",
    motivo: "Curación de urgencia (registro erróneo)",
    veterinario: "Dra. Ríos",
    costo: 95000,
  };

  console.log("\n=== Simulación de error y corrección con Editor ===");
  editor.agregar("Max", atencionError);
  console.log(
    "Error registrado en Max. Historial actual de Max:",
    registro.historiales.get("Max")?.aArreglo()
  );

  const deshizo = editor.deshacer();
  console.log("¿Se revirtió la última acción con deshacer()?:", deshizo);
  console.log(
    "Historial de Max tras deshacer():",
    registro.historiales.get("Max")?.aArreglo()
  );

  const atencionCorrecta = {
    fecha: "Sábado",
    hora: "10:25",
    motivo: "Curación de urgencia",
    veterinario: "Dra. Ríos",
    costo: 95000,
  };
  editor.agregar("Luna", atencionCorrecta);
  console.log(
    "Atención registrada en la mascota correcta (Luna):",
    registro.historiales.get("Luna")?.aArreglo()
  );

  // 4. Cálculo de promedios de espera por tipo
  const urgencias = atendidos.filter((item) => item.tipo.toLowerCase() === "urgencia");
  const generales = atendidos.filter((item) => item.tipo.toLowerCase() === "general");

  const promedioUrgencias =
    urgencias.length > 0
      ? urgencias.reduce((acc, item) => acc + item.minutosEspera, 0) / urgencias.length
      : 0;

  const promedioGenerales =
    generales.length > 0
      ? generales.reduce((acc, item) => acc + item.minutosEspera, 0) / generales.length
      : 0;

  return {
    atendidos,
    promedioUrgencias,
    promedioGenerales,
    registro,
    editor,
  };
}

const { atendidos, promedioUrgencias, promedioGenerales, registro } = simularManiana();

// Validación explícita al intentar llamar con la sala vacía tras finalizar
const recepcionVacia = new Recepcion();
llamarSiguienteSeguro(recepcionVacia, horaAMinutos("10:30"));

console.log("\n=== Reporte de atención (orden, horas y esperas) ===");
for (const item of atendidos) {
  console.log(
    `#${item.orden} | ${item.mascota} (${item.tipo}) | Llegada: ${item.horaLlegada} | Inicio: ${item.horaAtencion} | Fin: ${item.horaFin} | Espera: ${item.minutosEspera} min`
  );
}
console.log(`Promedio espera Urgencias: ${promedioUrgencias.toFixed(2)} min`);
console.log(`Promedio espera Generales: ${promedioGenerales.toFixed(2)} min`);

console.log("\n=== Historial clínico actualizado de mascotas atendidas ===");
for (const [mascota, lista] of registro.historiales.entries()) {
  const historial = lista.aArreglo();
  const costoTotal = historial.reduce((acc, at) => acc + at.costo, 0);
  console.log(`\nMascota: ${mascota} | Atenciones: ${historial.length} | Costo total: $${costoTotal}`);
  console.log(historial);
}
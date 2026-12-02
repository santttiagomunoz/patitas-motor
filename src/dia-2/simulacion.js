import {Cola} from './Cola-d2.js'
import { Recepcion } from './Recepcion-d2.js'

const citasVeterinaria = [
  {
    hora: "8:00",
    mascota: "Toby",
    tipo: "General",
    motivo: "Control de vacunas"
  },
  {
    hora: "8:05",
    mascota: "Max",
    tipo: "General",
    motivo: "Revisión de piel"
  },
  {
    hora: "8:10",
    mascota: "Luna",
    tipo: "Urgencia",
    motivo: "Intoxicación"
  },
  {
    hora: "8:20",
    mascota: "Simón",
    tipo: "General",
    motivo: "Corte de uñas"
  },
  {
    hora: "8:25",
    mascota: "Kira",
    tipo: "Urgencia",
    motivo: "Herida en pata"
  },
  {
    hora: "8:40",
    mascota: "Nala",
    tipo: "General",
    motivo: "Desparasitación"
  },
  {
    hora: "9:00",
    mascota: "Rocky",
    tipo: "Urgencia",
    motivo: "Dificultad para respirar"
  }
];

//mc-6.3-d2 && mc-6.4-d2 && mc-6.5-d2

export function minutosAHora(totalMinutos) {
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;
  return `${horas}:${String(minutos).padStart(2, "0")}`;
}

export function horaAMinutos(horaTexto) {
  const [horas, minutos] = horaTexto.split(":").map(Number);
  return horas * 60 + minutos;
}

const DURACION_CONSULTA_MIN = 20;

export function simularManiana(turnos = citasVeterinaria) {
  const colaUrgencias = new Cola()
  const colaGenerales = new Cola()
  const recepcion = new Recepcion(colaUrgencias, colaGenerales);
  const ordenados = [...turnos].sort((a, b) => horaAMinutos(a.hora) - horaAMinutos(b.hora));

  let idxLlegada = 0;
  let horaLibreMin = horaAMinutos("8:00");
  let minutoActual = horaAMinutos("8:00");
  const atendidos = [];

  while (atendidos.length < ordenados.length) {
    while (
      idxLlegada < ordenados.length &&
      horaAMinutos(ordenados[idxLlegada].hora) <= minutoActual
    ) {
      recepcion.registrarLlegada(ordenados[idxLlegada]);
      idxLlegada++;
    }

    if (minutoActual >= horaLibreMin) {
      const turno = recepcion.llamarSiguiente();
      if (turno) {
        const llegadaMin = horaAMinutos(turno.hora);
        const esperaMin = minutoActual - llegadaMin;

        atendidos.push({
          mascota: turno.mascota,
          tipo: turno.tipo,
          horaLlegada: turno.hora,
          horaAtencion: minutosAHora(minutoActual),
          minutosEspera: esperaMin,
        });

        horaLibreMin = minutoActual + DURACION_CONSULTA_MIN;
      }
    }

    // Si nadie ha llegado aún ni hay nadie en cola, avanzamos a la próxima llegada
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

  return { atendidos, promedioUrgencias, promedioGenerales };
}

const { atendidos, promedioUrgencias, promedioGenerales } = simularManiana();

console.log("=== Detalle por mascota ===");
for (const item of atendidos) {
  console.log(
    `${item.mascota} (${item.tipo}) | Llegada: ${item.horaLlegada} | Atención: ${item.horaAtencion} | Espera: ${item.minutosEspera} min`
  );
}

console.log("\n=== Promedios de espera ===");
console.log(`Urgencias: ${promedioUrgencias.toFixed(2)} min`);
console.log(`Generales: ${promedioGenerales.toFixed(2)} min`);
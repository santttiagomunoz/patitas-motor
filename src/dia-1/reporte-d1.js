import { RegistroClinico } from './RegistroClinico-d1.js'

//mc-4.3-d1
const atencionesIniciales = [
  { mascota: "Lola (gata)", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Lola (gata)", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
  { mascota: "Lola (gata)", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
  { mascota: "Toby (perro)", fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
  { mascota: "Toby (perro)", fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
  { mascota: "Toby (perro)", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Mía (gata)", fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
  { mascota: "Mía (gata)", fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 }
];

const registro = new RegistroClinico()

for (const atencion of atencionesIniciales) {
  registro.registrarAtencion(atencion.mascota, { fecha: atencion.fecha, motivo: atencion.motivo, veterinario: atencion.veterinario, costo: atencion.costo })
}

for (const [mascota, lista] of registro.historiales.entries()) {

  const atenciones = lista.aArreglo();
  const numeroAtenciones = atenciones.length; // o lista.obtenerTamanio()

  let costoTotal = 0;
  let ultimaVacunacion = "sin registro";

  lista.recorrer((atencion) => {
    costoTotal += atencion.costo;
  });

  ///mc-4.4-d1
  // Uso de `buscar` para verificar/ubicar vacunación
  const primeraVacunacion = lista.buscar((atencion) =>
    atencion.motivo.toLowerCase().includes("vacun")
  );

  if (primeraVacunacion) {
    // Como `buscar` suele devolver la primera coincidencia, revisamos todas
    // las coincidencias para quedarnos con la última vacunación registrada
    for (const atencion of atenciones) {
      if (atencion.motivo.toLowerCase().includes("vacun")) {
        ultimaVacunacion = `${atencion.fecha} - ${atencion.motivo} (${atencion.veterinario})`;
      }
    }
  }

  console.log(`=== Mascota: ${mascota} ===`);
  console.log("Historial:", atenciones);
  console.log("Número de atenciones:", numeroAtenciones);
  console.log("Costo total:", costoTotal);
  console.log("Última vacunación:", ultimaVacunacion);
  console.log("");
}

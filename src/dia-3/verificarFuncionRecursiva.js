import { RegistroClinico } from "../dominio/RegistroClinico-d1.js";
import { ListaEnlazada } from "../estructuras/ListaEnlazada-d1.js";

const registro = new RegistroClinico();

// Historiales base de Lola, Toby y Mía
const datosIniciales = [
  { mascota: "Lola (gata)", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Lola (gata)", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
  { mascota: "Lola (gata)", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },

  { mascota: "Toby (perro)", fecha: "10/01", motivo: "Consulta general", veterinario: "Dr. Gómez", costo: 60000 },
  { mascota: "Toby (perro)", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { mascota: "Toby (perro)", fecha: "18/05", motivo: "Otitis", veterinario: "Dr. Gómez", costo: 120000 },

  { mascota: "Mía (gata)", fecha: "12/02", motivo: "Ecografía", veterinario: "Dra. Ríos", costo: 160000 },
  { mascota: "Mía (gata)", fecha: "28/04", motivo: "Control renal", veterinario: "Dr. Gómez", costo: 120000 },
];

for (const item of datosIniciales) {
  registro.registrarAtencion(item.mascota, {
    fecha: item.fecha,
    motivo: item.motivo,
    veterinario: item.veterinario,
    costo: item.costo,
  });
}

// Punto 3: Comparar recursivo vs. iterativo en Lola, Toby y Mía
const condicionVacuna = (atencion) => atencion.motivo.toLowerCase().includes("vacun");
const condicionInexistente = (atencion) => atencion.motivo.toLowerCase().includes("radiografía");

for (const [mascota, lista] of registro.historiales.entries()) {
  let tamIterativo = 0;
  let costoIterativo = 0;
  lista.recorrer((a) => {
    tamIterativo++;
    costoIterativo += a.costo;
  });

  const tamRec = lista.tamanioRecursivo();
  const costoRec = lista.costoTotalRecursivo();
  const vacIter = lista.buscar(condicionVacuna);
  const vacRec = lista.buscarRecursivo(condicionVacuna);
  const noExisteIter = lista.buscar(condicionInexistente);
  const noExisteRec = lista.buscarRecursivo(condicionInexistente);

  console.log(`=== ${mascota} ===`);
  console.log("Tamaño igual:", tamIterativo === tamRec, `(${tamRec})`);
  console.log("Costo igual:", costoIterativo === costoRec, `(${costoRec})`);
  console.log("Buscar vacuna igual:", JSON.stringify(vacIter) === JSON.stringify(vacRec));
  console.log("Buscar inexistente igual:", noExisteIter === null && noExisteRec === null);
  console.log("Historial en orden inverso:");
  lista.imprimirAlReves();
}

// Punto 4: Lista con 100.000 atenciones y tamanioRecursivo()
const listaGrande = new ListaEnlazada();
for (let i = 0; i < 100_000; i++) {
  listaGrande.agregarAlFinal({ fecha: "01/06", motivo: `Atención #${i + 1}`, veterinario: "Dra. Ríos", costo: 50000 });
}

try {
  console.log("Tamaño recursivo 100k:", listaGrande.tamanioRecursivo());
} catch (error) {
  console.error("Error al ejecutar tamanioRecursivo() con 100.000 elementos:", error.name, "-", error.message);
}
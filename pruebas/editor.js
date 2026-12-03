import { RegistroClinico } from "../src/dominio/RegistroClinico-d1.js";
import { Editor } from "../src/dominio/Editor-d2.js";

const registro = new RegistroClinico();
const editor = new Editor(registro);
const mascota = "Lola (gata)";

const atencionA = { fecha: "02/02", motivo: "Vacunación anual (A)", veterinario: "Dra. Ríos", costo: 85000 };
const atencionB = { fecha: "15/03", motivo: "Control de peso (B)", veterinario: "Dr. Gómez", costo: 40000 };
const atencionC = { fecha: "20/05", motivo: "Limpieza dental (C)", veterinario: "Dra. Ríos", costo: 150000 };

function mostrarEstado(paso) {
  const historial = registro.historiales.get(mascota)?.aArreglo().map((a) => a.motivo) ?? [];
  const deshacer = editor.pilaDeshacer.aArreglo().map((ac) => `${ac.tipo}(${ac.atencion.motivo})`);
  const rehacer = editor.pilaRehacer.aArreglo().map((ac) => `${ac.tipo}(${ac.atencion.motivo})`);

  console.log(`=== ${paso} ===`);
  console.log("Historial:", historial);
  console.log("Pila Deshacer (tope -> base):", deshacer);
  console.log("Pila Rehacer  (tope -> base):", rehacer);
  console.log("");
}

editor.agregar(mascota, atencionA);
mostrarEstado("1. agregar A");

editor.agregar(mascota, atencionB);
mostrarEstado("2. agregar B");

editor.eliminar(mascota, (a) => a === atencionA);
mostrarEstado("3. eliminar A");

editor.deshacer();
mostrarEstado("4. deshacer (revierte eliminar A)");

editor.deshacer();
mostrarEstado("5. deshacer (revierte agregar B)");

editor.rehacer();
mostrarEstado("6. rehacer (reaplica agregar B)");

editor.agregar(mascota, atencionC);
mostrarEstado("7. agregar C (vacía pilaRehacer)");

const hizoAlgo = editor.rehacer();
console.log("¿El último rehacer ejecutó algo?:", hizoAlgo); // false
mostrarEstado("8. rehacer (sin efecto)");
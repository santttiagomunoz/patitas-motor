
//mc-9.1-d3
export const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [{//mc-9.6-d3
            nombre: "Oftalmología",
            servicios: [{ nombre: "Consulta oftalmológica", precio: 120000 }],
            subcategorias: [],
          }],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};


// mc-9.3-d3. Contar todos los servicios de la categoría y sus subcategorías
export function contarServicios(categoria) {
  let total = categoria.servicios ? categoria.servicios.length : 0;

  for (const sub of categoria.subcategorias || []) {
    total += contarServicios(sub);
  }

  return total;
}

// mc-9.4-d3. Listar el catálogo con sangría según el nivel y mostrar precios
export function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}[${categoria.nombre}]`);

  for (const servicio of categoria.servicios || []) {
    console.log(`${sangria}  - ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`);
  }

  for (const sub of categoria.subcategorias || []) {
    listarCatalogo(sub, nivel + 1);
  }
}

// mc-9.5-d3. Calcular cuántos niveles de profundidad tiene la categoría/catálogo
export function profundidad(categoria) {
  const subs = categoria.subcategorias || [];
  if (subs.length === 0) {
    return 1;
  }

  let maxSubProfundidad = 0;
  for (const sub of subs) {
    const p = profundidad(sub);
    if (p > maxSubProfundidad) {
      maxSubProfundidad = p;
    }
  }

  return 1 + maxSubProfundidad;
}

// --- Ejecución inicial --- descomentar si se encuentra comentado
// console.log("Total servicios catálogo:", contarServicios(catalogo)); // 10
// console.log("Profundidad catálogo:", profundidad(catalogo)); // 4 (Patitas -> Consultas -> Especializada -> hojas/nivel)
// listarCatalogo(catalogo);

//
//mc-10.1-d3. Buscar un servicio y detenerse en cuanto lo encuentre
export function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios || []) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const sub of categoria.subcategorias || []) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado; // Detiene la búsqueda al encontrarlo
    }
  }

  return null;
}

//mc-10.2-d3. Devolver la ruta completa hasta el servicio o null si no existe
export function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios || []) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  for (const sub of categoria.subcategorias || []) {
    const rutaSub = rutaDeServicio(sub, nombre);
    if (rutaSub !== null) {
      return [categoria.nombre, ...rutaSub];
    }
  }

  return null;
}

// Auxiliar: suma recursiva de todos los servicios de la categoría y subcategorías
function sumarServicios(categoria) {
  let subtotal = 0;

  for (const servicio of categoria.servicios || []) {
    subtotal += servicio.precio;
  }

  for (const sub of categoria.subcategorias || []) {
    subtotal += sumarServicios(sub);
  }

  return subtotal;
}

// mc-10.3-d3. Precio del paquete: suma recursiva + 10% de descuento una sola vez al final
export function precioPaquete(categoria) {
  const totalBruto = sumarServicios(categoria);
  return totalBruto * 0.9;
}

// mc-10.4-d3. Servicios con precio entre min y max (inclusive) en cualquier nivel
export function serviciosEnRango(categoria, min, max) {
  const resultados = [];

  for (const servicio of categoria.servicios || []) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultados.push(servicio);
    }
  }

  for (const sub of categoria.subcategorias || []) {
    resultados.push(...serviciosEnRango(sub, min, max));
  }

  return resultados;
}

// mc-10.5-d3. Pruebas: primer nivel, nivel más profundo y servicio inexistente ---
const casosPrueba = [
  { etiqueta: "Primer nivel", nombre: "Consulta general" },
  { etiqueta: "Nivel más profundo", nombre: "Gata" },
  { etiqueta: "No existe", nombre: "Rayos X" },
];

for (const caso of casosPrueba) {
  console.log(`\n=== Prueba: ${caso.etiqueta} ("${caso.nombre}") ===`);
  console.log("buscarServicio:", buscarServicio(catalogo, caso.nombre));
  console.log("rutaDeServicio:", rutaDeServicio(catalogo, caso.nombre));
}

console.log("\n=== Paquetes y rango de precios ===");
console.log("Precio paquete Cirugías:", precioPaquete(catalogo.subcategorias.find(c => c.nombre === "Cirugías")));
console.log("Precio paquete catálogo completo:", precioPaquete(catalogo));
console.log("Servicios entre $50.000 y $130.000:", serviciosEnRango(catalogo, 50000, 130000))
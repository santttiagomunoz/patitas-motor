### mc-1.6-d1
### Que paso con el recorrido al perder un nodo a proposito?

## Diagrama de nodos y flechas — Historial de Lola

### Cadena inicial (en orden cronológico)

```text
cabeza
  │
  ▼
┌──────────────────────────────────────────┐     ┌──────────────────────────────────────────┐     ┌──────────────────────────────────────────┐
│ dato: {                                  │     │ dato: {                                  │     │ dato: {                                  │
│   fecha: "02/02",                        │     │   fecha: "15/03",                        │     │   fecha: "20/05",                        │
│   motivo: "vacunación",                  │     │   motivo: "control de peso",             │     │   motivo: "limpieza dental",             │
│   veterinario: "Dra. Ríos",              │     │   veterinario: "Dr. Gómez",              │     │   veterinario: "Dra. Ríos",              │
│   costo: 85000                           │     │   costo: 40000                           │     │   costo: 150000                          │
│ }                                        │     │ }                                        │     │ }                                        │
│ siguiente ───────────────────────────────┼────►│ siguiente ───────────────────────────────┼────►│ siguiente ───────────────────────────────┼────► null
└──────────────────────────────────────────┘     └──────────────────────────────────────────┘     └──────────────────────────────────────────┘

### perdida de enlace (cabeza.siguiente = null)

cabeza
  │
  ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐ 
│ dato: fecha: "02/02", motivo: "Vacunacion anual", veterinario: "Dra. Rios", costo: 85000│
│ siguiente ───────────────────────────────┼────────────────────────────────────────────────────► null
└─────────────────────────────────────────────────────────────────────────────────────────┘

   (Enlace roto: ya no apunta al nodo 2 -> fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gomez", costo: 40000 )

┌──────────────────────────────────────────┐     ┌──────────────────────────────────────────┐
│ dato: 15/03 (control de peso)            │     │ dato: 20/05 (limpieza dental)            │
│ siguiente ───────────────────────────────┼────►│ siguiente ───────────────────────────────┼────► null
└──────────────────────────────────────────┘     └──────────────────────────────────────────┘



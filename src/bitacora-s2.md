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
```

### mc-2.1-d1

## Diagramas de referencias — `ListaEnlazada` (6 casos)

---

### Parte A: `agregarAlFinal(dato)`

#### Caso 1: Lista vacía (`tamanio: 0 -> 1`)
* **Estado inicial:** `cabeza -> null`, `cola -> null`
* **Referencias que cambian:**
  1. `cabeza` pasa de `null` al `nuevoNodo`.
  2. `cola` pasa de `null` al `nuevoNodo`.
  3. `tamanio` aumenta de `0` a `1` (`nuevoNodo.siguiente` queda en `null`).

```text
ANTES:
  cabeza ──► null
  cola   ──► null

DESPUÉS de agregarAlFinal(A):
  cabeza ──┐
           ▼
         ┌───────────┬──────┐
         │ dato: A   │ sig  ├──► null
         └───────────┴──────┘
           ▲
  cola   ──┘
```

#### Caso 2: Lista con 1 nodo (`tamanio: 1 -> 2`)
* **Estado inicial:** `cabeza -> [A]`, `cola -> [A]`
* **Referencias que cambian:**
  1. `cola.siguiente` (es decir, `[A].siguiente`) pasa de `null` al `nuevoNodo` (`[B]`).
  2. `cola` pasa de `[A]` a `[B]`.
  3. `cabeza` **no cambia** (sigue apuntando a `[A]`).
  4. `tamanio` aumenta de `1` a `2`.

```text
ANTES:
  cabeza ──┐
           ▼
         ┌───────────┬──────┐
         │ dato: A   │ sig  ├──► null
         └───────────┴──────┘
           ▲
  cola   ──┘

DESPUÉS de agregarAlFinal(B):
  cabeza ──► ┌───────────┬──────┐     ┌───────────┬──────┐
             │ dato: A   │ sig  ├────►│ dato: B   │ sig  ├──► null
             └───────────┴──────┘     └───────────┴──────┘
                                        ▲
  cola ─────────────────────────────────┘
```

#### Caso 3: Lista con varios nodos (`tamanio: n -> n + 1`)
* **Estado inicial:** `cabeza -> [A] -> [B]`, `cola -> [B]`
* **Referencias que cambian:**
  1. `cola.siguiente` (`[B].siguiente`) pasa de `null` al `nuevoNodo` (`[C]`).
  2. `cola` avanza de `[B]` a `[C]`.
  3. `cabeza` **no cambia** (sigue apuntando a `[A]`).
  4. `tamanio` aumenta en `1`.

```text
ANTES:
  cabeza ──► ┌───────────┬──────┐     ┌───────────┬──────┐
             │ dato: A   │ sig  ├────►│ dato: B   │ sig  ├──► null
             └───────────┴──────┘     └───────────┴──────┘
                                        ▲
  cola ─────────────────────────────────┘

DESPUÉS de agregarAlFinal(C):
  cabeza ──► ┌───────────┬──────┐     ┌───────────┬──────┐     ┌───────────┬──────┐
             │ dato: A   │ sig  ├────►│ dato: B   │ sig  ├────►│ dato: C   │ sig  ├──► null
             └───────────┴──────┘     └───────────┴──────┘     └───────────┴──────┘
                                                                 ▲
  cola ──────────────────────────────────────────────────────────┘
```

---

### Parte B: `agregarAlInicio(dato)`

#### Caso 4: Lista vacía (`tamanio: 0 -> 1`)
* **Estado inicial:** `cabeza -> null`, `cola -> null`
* **Referencias que cambian:**
  1. `cabeza` pasa de `null` al `nuevoNodo`.
  2. `cola` pasa de `null` al `nuevoNodo`.
  3. `tamanio` aumenta de `0` a `1` (`nuevoNodo.siguiente` queda en `null`).

```text
ANTES:
  cabeza ──► null
  cola   ──► null

DESPUÉS de agregarAlInicio(A):
  cabeza ──┐
           ▼
         ┌───────────┬──────┐
         │ dato: A   │ sig  ├──► null
         └───────────┴──────┘
           ▲
  cola   ──┘
```

#### Caso 5: Lista con 1 nodo (`tamanio: 1 -> 2`)
* **Estado inicial:** `cabeza -> [A]`, `cola -> [A]`
* **Referencias que cambian:**
  1. `nuevoNodo.siguiente` (`[Z].siguiente`) apunta a la `cabeza` actual (`[A]`).
  2. `cabeza` pasa de `[A]` al `nuevoNodo` (`[Z]`).
  3. `cola` **no cambia** (sigue apuntando a `[A]`).
  4. `tamanio` aumenta de `1` a `2`.

```text
ANTES:
  cabeza ──┐
           ▼
         ┌───────────┬──────┐
         │ dato: A   │ sig  ├──► null
         └───────────┴──────┘
           ▲
  cola   ──┘

DESPUÉS de agregarAlInicio(Z):
  cabeza ──► ┌───────────┬──────┐     ┌───────────┬──────┐
             │ dato: Z   │ sig  ├────►│ dato: A   │ sig  ├──► null
             └───────────┴──────┘     └───────────┴──────┘
                                        ▲
  cola ─────────────────────────────────┘
```

#### Caso 6: Lista con varios nodos (`tamanio: n -> n + 1`)
* **Estado inicial:** `cabeza -> [Z] -> [A]`, `cola -> [A]`
* **Referencias que cambian:**
  1. `nuevoNodo.siguiente` (`[Y].siguiente`) apunta a la `cabeza` actual (`[Z]`).
  2. `cabeza` pasa de `[Z]` al `nuevoNodo` (`[Y]`).
  3. `cola` **no cambia** (sigue apuntando al último nodo `[A]`).
  4. `tamanio` aumenta en `1`.

```text
ANTES:
  cabeza ──► ┌───────────┬──────┐     ┌───────────┬──────┐
             │ dato: Z   │ sig  ├────►│ dato: A   │ sig  ├──► null
             └───────────┴──────┘     └───────────┴──────┘
                                        ▲
  cola ─────────────────────────────────┘

DESPUÉS de agregarAlInicio(Y):
  cabeza ──► ┌───────────┬──────┐     ┌───────────┬──────┐     ┌───────────┬──────┐
             │ dato: Y   │ sig  ├────►│ dato: Z   │ sig  ├────►│ dato: A   │ sig  ├──► null
             └───────────┴──────┘     └───────────┴──────┘     └───────────┴──────┘
                                                                 ▲
  cola ──────────────────────────────────────────────────────────┘
```

### mc-3.3-d1

## Diagramas de eliminación — `ListaEnlazada`

### Caso 1: Eliminar la cabeza (`[A] -> [B] -> [C] -> null`, eliminar `A`)
* **Referencias que cambian:**
  1. `cabeza` pasa de `[A]` a `[B]` (`cabeza.siguiente`).
  2. `cola` sigue en `[C]`.
  3. `tamanio` disminuye en `1`.

```text
ANTES:
  cabeza ──► [A] ──► [B] ──► [C] ──► null
                               ▲
  cola ────────────────────────┘

DESPUÉS de eliminar(A):
             [A] (desconectado)
  cabeza ──► [B] ──► [C] ──► null
                       ▲
  cola ────────────────┘

```

### Caso 2: Eliminar un nodo intermedio (`[A] -> [B] -> [C] -> null`, eliminar `B`)
* **Referencias que cambian:**
  1. `anterior.siguiente` (`[A].siguiente`) pasa de `[B]` a `[C]` (`actual.siguiente`)
  2. `cabeza` sigue en `[A]` y `cola` sigue en `[C]`
  3. `tamanio` disminuye en `1`.

```text
ANTES:
  cabeza ──► [A] ──► [B] ──► [C] ──► null
                               ▲
  cola ────────────────────────┘

DESPUÉS de eliminar(B):
  cabeza ──► [A] ──────────► [C] ──► null
               [B] (saltado)   ▲
  cola ────────────────────────┘
```

### Caso 3: Eliminar la cola (`[A] -> [B] -> [C] -> null`, eliminar `C`)
* **Referencias que cambian:**
  1. `anterior.siguiente` (`[B].siguiente`) pasa de `[C]` a `null`
  2. `cola` retrocede de `[C]` a anterior `[B]`
  3. `cabeza` sigue en `[A]`; `tamanio` disminuye en `1`.

```text 
ANTES:
  cabeza ──► [A] ──► [B] ──► [C] ──► null
                               ▲
  cola ────────────────────────┘

DESPUÉS de eliminar(C):
  cabeza ──► [A] ──► [B] ──► null
                       ▲     [C] (desconectado)
  cola ────────────────┘
```
### mc-3.6-d1
###  Complejidades y explicación
 para la bitácoraComplejidad temporal de operaciones:
- agregarAlInicio y agregarAlFinal (con punteros cabeza y cola): $O(1)$.
- buscar(condicion): $O(n)$ en el peor caso (recorre hasta el final o hasta encontrar la coincidencia).
- insertarDespuesDe(condicion, dato): $O(n)$ en el peor caso para ubicar el nodo objetivo; el enlace y la actualización de cola son $O(1)$.
- eliminar(condicion): $O(n)$ en el peor caso para ubicar el nodo y su anterior; el desenlace y ajuste de punteros son $O(1)$.

#### Por qué eliminar la cola en una lista simplemente enlazada requiere recorrerla:
- Cada nodo solo guarda referencia a siguiente (no a anterior).
- Aunque this.cola apunta directamente al último nodo, al eliminarlo necesitas que el penúltimo nodo pase a apuntar a null y se convierta en la nueva this.cola.
- Sin enlace hacia atrás, la única forma de hallar ese penúltimo nodo es empezar en this.cabeza y avanzar nodo a nodo hasta llegar justo antes de this.cola, lo cual toma tiempo lineal $O(n)$.


### mc-4.5-d1
### tabla de comparacion entre lista enlazada y arreglo

| Operación | `ListaEnlazada` (Complejidad) | Arreglo / `Array` (Complejidad) | Notas |
| :--- | :--- | :--- | :--- |
| Agregar al final | $O(1)$ | $O(1)$ amortizado | En `ListaEnlazada` con puntero a `cola`; en `Array` con `.push()` (salvo redimensionamiento ocasional). |
| Agregar al inicio | $O(1)$ | $O(n)$ | En `ListaEnlazada` solo reenlaza `cabeza`; en `Array` con `.unshift()` debe desplazar los $n$ elementos. |
| Acceder a la atención número $k$ | $O(k)$ / $O(n)$ | $O(1)$ | En `ListaEnlazada` requiere avanzar nodo por nodo hasta $k$; en `Array` hay acceso directo por índice `arr[k]`. |
| Buscar | $O(n)$ | $O(n)$ | En el peor caso ambas estructuras recorren secuencialmente hasta encontrar la coincidencia o llegar al final. |
| Eliminar la primera | $O(1)$ | $O(n)$ | En `ListaEnlazada` solo mueve `cabeza` a `cabeza.siguiente`; en `Array` con `.shift()` desplaza los elementos restantes. |


### mc-5.1-d2

## Estado de la cola — Encolar (Lola, Toby, Mía) y desencolar una vez

### 1. Después de `encolar("Lola")`
* `frente` y `final` apuntan al único nodo (`Lola`).

```text
frente ──┐
         ▼
       ┌──────────┬───────────┐
       │ dato:    │ siguiente │
       │ "Lola"   │ ──► null  │
       └──────────┴───────────┘
         ▲
final  ──┘
```
### Despues de encolar("Toby")
- `[Lola].siguiente` pasa de null a `[Toby]`
- `final` avanza de `[Lola]` a `[Toby]`; `frente` sigue en `[Lola]`

```text
frente
  │
  ▼
┌──────────┬───────────┐     ┌──────────┬───────────┐
│ dato:    │ siguiente ├────►│ dato:    │ siguiente │
│ "Lola"   │           │     │ "Toby"   │ ──► null  │
└──────────┴───────────┘     └──────────┴───────────┘
                               ▲
final  ────────────────────────┘
```

### Después de encolar("Mía")

  `[Toby].siguiente` pasa de null a `[Mía].`

  final avanza de `[Toby]` a `[Mía]`; frente sigue en `[Lola]`.

```text
frente
  │
  ▼
┌──────────┬───────────┐     ┌──────────┬───────────┐     ┌──────────┬───────────┐
│ dato:    │ siguiente ├────►│ dato:    │ siguiente ├────►│ dato:    │ siguiente │
│ "Lola"   │           │     │ "Toby"   │           │     │ "Mía"    │ ──► null  │
└──────────┴───────────┘     └──────────┴───────────┘     └──────────┴───────────┘
                                                              ▲
final  ───────────────────────────────────────────────────────┘
```

### Después de desencolar() (sale "Lola")

  Sale "Lola" (el primer elemento en entrar).

  frente avanza de `[Lola]` a `[Toby]`.

  final permanece en `[Mía]`.

[Lola] (desencolado / fuera de la cola)

```text

frente
  │
  ▼
┌──────────┬───────────┐     ┌──────────┬───────────┐
│ dato:    │ siguiente ├────►│ dato:    │ siguiente │
│ "Toby"   │           │     │ "Mía"    │ ──► null  │
└──────────┴───────────┘     └──────────┴───────────┘
                               ▲
final  ────────────────────────┘
```



### mc-5.5-d2 comparacion arreglo VS cola


## Benchmark: 100.000 turnos — `Cola` (Nodos) vs. `Array` (`push` / `shift`)

* **Volumen de prueba:** 100.000 turnos (`{ mascota, tutor, horaLlegada, motivo }`).
* **Entorno:** Node.js / V8 (medición con `performance.now()`).

| Estructura | Encolar 100.000 (`encolar` / `push`) | Desencolar 100.000 (`desencolar` / `shift`) |
| :--- | :--- | :--- | :--- |
| `Cola` (con `Nodo`, `frente` y `final`) | `[9.048 ms]` | `[3.609ms]` | `[12.657 ms]` |
| `Array` nativo (`push` / `shift`) | `[4.693 ms]` | `[123351/216 ms]` | `[13355.909 ms]` |

* **Observación:** Encolar 100.000 elementos es muy rápido en ambas estructuras, pero al desencolar los 100.000 turnos la diferencia es marcada: `Cola.desencolar()` solo reasigna `this.frente`, mientras que `Array.shift()` debe desplazar los elementos restantes en cada extracción.

### mc-5.6-d2 

## Complejidad Big-O: `Cola` (Nodos) vs. `Array` (`push` / `shift`)

| Operación | `Cola` (Nodos) — Temporal | `Array` (`push` / `shift`) — Temporal | Complejidad Espacial (por operación) | Justificación técnica |
| :--- | :---: | :---: | :---: | :--- |
| `encolar(dato)` / `.push(dato)` | $O(1)$ | $O(1)$ amortizado | $O(1)$ | La `Cola` enlaza el nuevo nodo a `this.final` y mueve el puntero. El `Array` agrega al final en el siguiente índice libre (salvo redimensionamiento ocasional). |
| `desencolar()` / `.shift()` | $O(1)$ | $O(n)$ | $O(1)$ | La `Cola` solo avanza `this.frente = this.frente.siguiente`. El `Array` elimina el índice `0` y desplaza los $n - 1$ elementos restantes a la izquierda. |
| `verFrente()` / `arr[0]` | $O(1)$ | $O(1)$ | $O(1)$ | Ambos consultan directamente el primer elemento (`this.frente.dato` o `arr[0]`) sin recorrer la estructura. |
| `estaVacia()` / `arr.length === 0` | $O(1)$ | $O(1)$ | $O(1)$ | Ambos revisan estado ya conocido (`this._tamanio` / `this.frente` o `arr.length`) en tiempo constante. |
| `tamanio()` / `arr.length` | $O(1)$ | $O(1)$ | $O(1)$ | El contador `this._tamanio` y `arr.length` entregan el tamaño sin contar elementos uno a uno. |

* **Espacio total de la estructura ($n$ elementos):** Ambas ocupan $O(n)$ en memoria para almacenar $n$ turnos.

### Explicación de la diferencia

* **Por qué `.shift()` degrada a $O(n^2)$ al desencolar $n$ turnos:** Al sacar el elemento del índice `0` de un arreglo contiguo, el motor debe mover los $n - 1$ elementos restantes una posición hacia la izquierda para reindexarlos. Repetir `.shift()` para $100.000$ turnos implica $\frac{n(n - 1)}{2}$ desplazamientos acumulativos, es decir, $O(n^2)$ en total.
* **Por qué la `Cola` con `Nodo` es $O(1)$ por operación y $O(n)$ en total:** Con punteros a `frente` y `final` y nodos enlazados, sacar el turno del frente solo reasigna `this.frente = this.frente.siguiente` sin mover ningún otro nodo en memoria.

### mc-6.2-d2

### calculo de orden de atencion 


| macota | orden de atencion | hora llegada | hora atencion | minutos de espera |
|---|---|---|---|---|
| toby | 1 | 8:00 | 8:00 | 0 |
| luna | 2 | 8:10 | 8:20 | 10 |
| kira | 3 | 8:25 | 8:40 | 15 |
| rocky | 4 | 9:00 | 9:00 | 0 |
| max | 5 | 8:05 | 9:20 | 75 |
| simón | 6 | 8:20 | 9:40 | 80 |
| nala | 7 | 8:40 | 10:00 | 80 |


### mc-7.5-d2 && mc-7.6-d2

## Implementación de `Pila` (LIFO) y sistema Deshacer / Rehacer

### 1. Justificación de diseño de `src/Pila.js`
Para implementar la clase `Pila` se eligió una estructura enlazada **reutilizando la clase `Nodo`** en lugar de un arreglo nativo, manteniendo una referencia directa al `tope` y un contador interno `_tamanio`:

* **Tiempo constante estricto $O(1)$:** Tanto `apilar(dato)` como `desapilar()` solo reasignan la referencia `this.tope` sin desplazamientos ni redimensionamientos de memoria interna (que en arreglos dinámicos son $O(1)$ amortizado, pero $O(n)$ en el peor caso al expandir capacidad).
* **Consistencia estructural:** Mantiene la misma arquitectura basada en nodos utilizada en `ListaEnlazada` y `Cola` dentro del proyecto.

| Método | Complejidad Temporal | Complejidad Espacial | Descripción |
| :--- | :---: | :---: | :--- |
| `apilar(dato)` | $O(1)$ | $O(1)$ | Crea un `Nodo`, lo enlaza al `tope` actual y actualiza `this.tope`. |
| `desapilar()` | $O(1)$ | $O(1)$ | Retorna el dato del `tope` y avanza `this.tope = this.tope.siguiente`. |
| `verTope()` | $O(1)$ | $O(1)$ | Consulta `this.tope.dato` sin modificar la pila. |
| `estaVacia()` | $O(1)$ | $O(1)$ | Verifica si `this.tope === null`. |
| `tamanio()` | $O(1)$ | $O(1)$ | Retorna el contador `this._tamanio`. |

---

### 2. Traza de ejecución: Deshacer y Rehacer (`Editor`)

Secuencia ejecutada sobre el historial de una mascota (`[tope -> base]` en las pilas):

| Paso | Operación | Historial resultante | `pilaDeshacer` (`tope -> base`) | `pilaRehacer` (`tope -> base`) | Observación |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | `agregar A` | `[A]` | `[AGREGAR(A)]` | `[]` | Se registra `A` y se apila la acción. |
| **2** | `agregar B` | `[A, B]` | `[AGREGAR(B), AGREGAR(A)]` | `[]` | Se registra `B` al final del historial. |
| **3** | `eliminar A` | `[B]` | `[ELIMINAR(A), AGREGAR(B), AGREGAR(A)]` | `[]` | Se elimina `A` y se guarda el objeto eliminado para poder restaurarlo. |
| **4** | `deshacer` | `[B, A]` | `[AGREGAR(B), AGREGAR(A)]` | `[ELIMINAR(A)]` | Revierte `eliminar A` reinsertando `A` y mueve la acción a `pilaRehacer`. |
| **5** | `deshacer` | `[A]` | `[AGREGAR(A)]` | `[AGREGAR(B), ELIMINAR(A)]` | Revierte `agregar B` eliminando `B` y apila `AGREGAR(B)` en `pilaRehacer`. |
| **6** | `rehacer` | `[A, B]` | `[AGREGAR(B), AGREGAR(A)]` | `[ELIMINAR(A)]` | Reaplica el tope de `pilaRehacer` (`AGREGAR(B)`) y lo devuelve a `pilaDeshacer`. |
| **7** | `agregar C` | `[A, B, C]` | `[AGREGAR(C), AGREGAR(B), AGREGAR(A)]` | `[]` | **Regla aplicada:** al ejecutar una acción nueva, `pilaRehacer` se vacía por completo (se descarta `ELIMINAR(A)`). |
| **8** | `rehacer` | `[A, B, C]` | `[AGREGAR(C), AGREGAR(B), AGREGAR(A)]` | `[]` | `pilaRehacer` está vacía; el método retorna `false` y **no realiza ningún cambio**. |

### mc-8.5-d2

## v0.2 — Estructuras del motor Patitas-Motor

| Estructura | Principio | Uso en Patitas-Motor | Complejidad de operaciones principales |
| :--- | :--- | :--- | :--- |
| `Nodo` (`src/Nodo.js`) | Unidad enlazada | Almacena `dato` y la referencia `siguiente` para construir listas, colas y pilas enlazadas. | Creación y enlace: $O(1)$ tiempo / $O(1)$ espacio. |
| `ListaEnlazada` (`src/ListaEnlazada.js`) | Secuencial (enlazada) | Guarda el historial clínico cronológico de cada mascota (`cabeza`, `cola`, `tamanio`). | `agregarAlInicio` / `agregarAlFinal`: $O(1)$ tiempo; `buscar` / `eliminar`: $O(n)$ tiempo; `aArreglo` / `recorrer`: $O(n)$ tiempo / $O(n)$ espacio. |
| `Cola` (`src/Cola.js`) | **FIFO** (*First In, First Out*) | Administra las filas de espera en `Recepcion` (colas separadas de `urgencias` y `generales`). | `encolar` / `desencolar` / `verFrente` / `estaVacia` / `tamanio`: $O(1)$ tiempo / $O(1)$ espacio. |
| `Pila` (`src/Pila.js`) | **LIFO** (*Last In, First Out*) | Implementa `pilaDeshacer` y `pilaRehacer` en `Editor` para revertir y reaplicar acciones. | `apilar` / `desapilar` / `verTope` / `estaVacia` / `tamanio`: $O(1)$ tiempo / $O(1)$ espacio. |
| `RegistroClinico` (`src/RegistroClinico.js`) | Clave-valor (`Map`) + secuencial | Indexa cada mascota con su `ListaEnlazada` de atenciones clínicas. | `registrarAtencion`: $O(1)$ promedio (más costo de `agregarAlFinal` en $O(1)$); espacio $O(m \cdot a)$ ($m$ mascotas, $a$ atenciones). |

### mc-9.2-d2

## Análisis recursivo — Catálogo de servicios "Patitas"

### 1. `contarServicios(categoria)`
* **Caso base:** Si `categoria.subcategorias` está vacío (`length === 0`), no hay subcategorías por explorar y la recursión en esa rama termina; el aporte de subcategorías es `0`.
* **Reducción:** Se reduce el problema evaluando cada subcategoría `sub` de `categoria.subcategorias` de forma independiente (`contarServicios(sub)`).
* **Combinación:** Se suma la cantidad de servicios directos de la categoría actual (`categoria.servicios.length`) más la suma de los servicios devueltos por cada llamada recursiva a sus subcategorías.

### 2. `listarCatalogo(categoria, nivel)`
* **Caso base:** Si `categoria.subcategorias` está vacío (`length === 0`), se imprimen los servicios de la categoría actual (si los tiene) y no se realizan más llamadas recursivas en esa rama.
* **Reducción:** Se avanza hacia cada subcategoría `sub` incrementando el nivel de sangría en `1` (`listarCatalogo(sub, nivel + 1)`).
* **Combinación:** Se imprime primero el nombre de la categoría actual con su sangría, luego cada servicio de esa categoría con su precio, y finalmente se concatenan/imprimen los recorridos de cada subcategoría en su respectivo nivel.

### 3. `profundidad(categoria)`
* **Caso base:** Si `categoria.subcategorias` está vacío (`length === 0`), el subárbol llega hasta este nodo, por lo que su profundidad es `1` (cuenta el nivel de la categoría actual).
* **Reducción:** Se calcula recursivamente `profundidad(sub)` para cada subcategoría `sub` en `categoria.subcategorias`.
* **Combinación:** Se toma el valor máximo entre las profundidades de las subcategorías (`Math.max(...)`) y se le suma `1` por el nivel de la categoría actual (`1 + maxProfundidadSub`).

### mc-9.7-d3

## Traza de pila de llamadas: `contarServicios(cirugias)`

En `"Cirugías"`:
* Servicios propios: `0` (`servicios: []`)
* Subcategorías: `"Esterilización"` (`servicios`: 2, `subcategorias`: `[]`) y `"Limpieza dental"` (`servicios`: 1, `subcategorias`: `[]`).

### Fase de apilamiento (llamadas que entran a la pila)
1. Entra `contarServicios("Cirugías")` -> `total = 0`. Llama a `contarServicios("Esterilización")`.
2. Entra `contarServicios("Esterilización")` -> `total = 2`. `subcategorias` está vacío (caso base). Retorna `2`.

### Fase de desapilamiento y continuación
3. Vuelve a `contarServicios("Cirugías")` -> `total` pasa a `0 + 2 = 2`. Llama a `contarServicios("Limpieza dental")`.
4. Entra `contarServicios("Limpieza dental")` -> `total = 1`. `subcategorias` está vacío (caso base). Retorna `1`.
5. Vuelve a `contarServicios("Cirugías")` -> `total` pasa a `2 + 1 = 3`. Termina el bucle y retorna `3`.

**Resultado final:** `3` servicios en `"Cirugías"`.

### mc-10.6-d3

## Error común en `precioPaquete(categoria)`: aplicar el descuento en cada llamada recursiva

### ¿En qué consiste el error?
Consiste en multiplicar por `0.9` (aplicar el 10 % de descuento) dentro de cada llamada recursiva en lugar de sumar primero todos los servicios de la categoría y sus subcategorías y aplicar el `10 %` **una sola vez al final**.

### Ejemplo numérico con `"Cirugías"`
Supongamos la categoría `"Cirugías"` con:
* `"Esterilización"`: `"Gata"` (`$280.000`) + `"Perra"` (`$350.000`) = `$630.000`
* `"Limpieza dental"`: `"Con anestesia"` (`$150.000`)

**Suma total de servicios del paquete:**
`280.000 + 350.000 + 150.000 = $780.000`

* **Cálculo correcto (10 % una sola vez al final):**
  `780.000 * 0.9 = $702.000` (descuento total de `$78.000`).

* **Cálculo incorrecto (aplicando 10 % en cada subcategoría y luego 10 % al total):**
  1. En `"Esterilización"`: `630.000 * 0.9 = $567.000`
  2. En `"Limpieza dental"`: `150.000 * 0.9 = $135.000`
  3. Suma parcial en `"Cirugías"`: `567.000 + 135.000 = $702.000`
  4. Si además `"Cirugías"` aplica otro `0.9` al retornar: `702.000 * 0.9 = $631.800` (un descuento real del `19 %`, es decir, `$148.200` de descuento en vez del `10 %` prometido).

### ¿Por qué es incorrecto?
1. **Rompe la regla de negocio:** El paquete ofrece un **10 % de descuento sobre el total**, no descuentos acumulativos en cascada por cada nivel de profundidad.
2. **Depende de la profundidad del árbol:** Si mañana agregas una subcategoría más profunda, aplicar descuentos en cada nivel alteraría el porcentaje de descuento según cuántos niveles tenga esa rama.
3. **Mezcla responsabilidades:** La función recursiva debe encargarse de **agregar/sumar** valores del árbol, y el cálculo del descuento debe hacerse sobre el total consolidado.

### mc-11.2-d3

## Recursividad en `ListaEnlazada`: análisis, estrés (100.000 nodos) y decisión oficial

### 1. ¿Por qué `imprimirAlReves()` funciona con la pila de llamadas?
En `imprimirAlReves()`, la función auxiliar primero invoca `imprimirDesde(nodo.siguiente)` y **después** ejecuta `console.log(nodo.dato)`.
* Al recorrer desde `cabeza` hacia el final, cada llamada recursiva guarda su propio marco de ejecución (*stack frame*) con su `nodo` local en la **pila de llamadas** (*call stack*).
* Cuando `nodo === null` (caso base), las llamadas comienzan a retornar y desapilarse en orden **LIFO** (*Last In, First Out*): el último *frame* en entrar (el último nodo de la lista) es el primero en salir y ejecutar su `console.log`, retrocediendo hasta `cabeza` sin usar arreglos ni pilas explícitas.

### mc-11.4-d3

### Prueba con 100.000 atenciones y memoria $O$ de la pila de llamadas
* **Resultado observado:** Al ejecutar `tamanioRecursivo()` sobre una `ListaEnlazada` con `100.000` atenciones, el motor lanza un `RangeError: Maximum call stack size exceeded` (desbordamiento de la pila de llamadas).
* **Relación con la memoria $O$ de la pila de llamadas:** Cada llamada recursiva añade un marco en el *call stack* hasta alcanzar el caso base (`nodo === null`), por lo que la memoria de la pila de llamadas crece de forma lineal **$O(n)$** con la cantidad de nodos. En JavaScript/Node.js, la pila de llamadas tiene un límite fijo de profundidad (típicamente ~10.000–15.000 marcos según el entorno y el tamaño del marco), por lo que $n = 100.000$ supera ese tope antes de llegar al final de la lista.

### mc-11.5-d3

### Complejidad iterativa vs. recursiva por operación

| Operación | Tiempo (Iterativa) | Memoria (Iterativa) | Tiempo (Recursiva) | Memoria (Recursiva — *call stack*) |
| :--- | :---: | :---: | :---: | :---: |
| `tamanio` (`obtenerTamanio()` vs. `tamanioRecursivo()`) | $O(1)$ *(con contador)* / $O(n)$ *(recorriendo)* | $O(1)$ | $O(n)$ | $O(n)$ |
| `costoTotal` (recorrido iterativo vs. `costoTotalRecursivo()`) | $O(n)$ | $O(1)$ | $O(n)$ | $O(n)$ |
| `buscar(condicion)` (`buscar()` vs. `buscarRecursivo()`) | $O(n)$ | $O(1)$ | $O(n)$ | $O(n)$ |
| `imprimirAlReves()` (pila explícita/arreglo vs. recursión en *call stack*) | $O(n)$ | $O(n)$ *(estructura auxiliar)* | $O(n)$ | $O(n)$ *(marcos en *call stack*) |

### mc-11.6-d3

### Decisión oficial en el motor y justificación

* **`tamanio`:** Dejar como oficial el acceso/contador en **$O(1)$** (o recorrido iterativo en $O(1)$ de memoria si no se usa contador). **Justificación:** `tamanioRecursivo()` tarda $O(n)$ y falla con `RangeError` en listas grandes (100.000 atenciones); en producción no podemos depender de la profundidad de la pila para saber cuántos turnos o atenciones hay.
* **`costoTotal` y `buscar(condicion)`:** Dejar como oficiales las **versiones iterativas** ($O(n)$ tiempo, $O(1)$ memoria). **Justificación:** Ambas hacen exactamente el mismo trabajo asintótico en tiempo, pero la versión iterativa usa memoria constante $O(1)$ y no corre riesgo de desbordar el *call stack* cuando crezca el historial clínico de una mascota.
* **`imprimirAlReves()`:** Mantener la **versión recursiva** para historiales de tamaño normal/clínico, documentando su límite en listas muy extensas (o migrando a pila explícita si se requieren volúmenes masivos). **Justificación:** Expresa de forma directa y limpia el recorrido inverso sobre una lista simplemente enlazada sin asignar arreglos intermedios.

---

### mc-12.6-d3 Cierre en la bitácora

```markdown
## Cierre de bitácora — Patitas v1.0

### Resumen de lo construido y decisiones por etapa

* **Nodos y enlace manual (`Nodo`):** Se construyó la unidad enlazada con `dato` y `siguiente`. Se eligió enlace por punteros en lugar de arreglos con desplazamientos para preparar estructuras dinámicas sin reindexación.
* **Historial por mascota (`ListaEnlazada` y `RegistroClinico`):** Cada mascota tiene su propia `ListaEnlazada` indexada en un `Map`. Se eligió `ListaEnlazada` con punteros a `cabeza` y `cola` porque agregar al final en orden cronológico toma $O(1)$ y el historial crece de forma dinámica sin desplazar elementos.
* **Operaciones recursivas sobre listas:** Se implementaron recorridos y consultas recursivas sobre nodos y se contrastaron frente a iteración; se comprobó que la recursión es clara para árboles, pero en listas muy largas (100.000 nodos) puede agotar la pila de llamadas ($O(n)$ en *call stack*), por lo que en listas extensas la iteración es más segura.
* **Sala de espera y urgencias (`Cola` y `Recepcion`):** Se implementó `Cola` FIFO con nodos (`frente` y `final` en $O(1)$) y dos colas en `Recepcion` (`urgencias` y `generales`). Se eligió `Cola` enlazada frente a `Array.shift()` para evitar desplazamientos $O(n)$ al atender pacientes.
* **Deshacer y rehacer (`Pila` y `Editor`):** Se implementó `Pila` LIFO en $O(1)$ y dos pilas en `Editor` (`pilaDeshacer` y `pilaRehacer`). La estructura LIFO modela de forma natural el orden inverso de las acciones, y vaciar `pilaRehacer` ante una nueva acción evita ramas inconsistentes de historial.
* **Catálogo jerárquico (`catalogo.js`):** Dado que categorías y subcategorías tienen estructura recursiva de profundidad variable, se usó recursión con caso base claro, corte temprano en búsquedas, reconstrucción de ruta y suma recursiva aplicando el 10 % de descuento una sola vez al final.
* **Integración final (`demo.js` y `pruebas/todo.js`):** Se unificaron todos los módulos en una demostración de un solo comando y se añadieron pruebas de casos normales y bordes con reporte `OK` / `FALLA`.
# Bitácora: nodos de atenciones clínicas

Las atenciones de Lola (gata de 4 años) están enlazadas en orden cronológico. Cada nodo guarda una atención en `dato` y una referencia al siguiente nodo en `siguiente`.

```text
cabeza
  |
  v
[02/02 Vacunación | $85.000] -> [15/03 Control de peso | $40.000] -> [20/05 Limpieza dental | $150.000] -> null
```

El primer recorrido avanza con `while (actual !== null)` e imprime las tres atenciones. Un segundo recorrido suma sus costos: **$275.000**.

## Enlace perdido

En la demostración, `vacunacion.siguiente = null` elimina la referencia que permitía llegar al segundo nodo. A partir de `cabeza`, el recorrido solo puede imprimir la vacunación y termina al encontrar `null`. Los nodos del control de peso y la limpieza dental siguen existiendo en memoria, pero ya no son alcanzables desde la cabeza; la cadena perdió su camino hacia ellos.

## Diseño previo: referencias de cabeza y cola

Antes de implementar la lista, estos diagramas muestran cómo deben cambiar `cabeza`, `cola` y los enlaces `siguiente`. `∅` representa `null`.

### Agregar al final

Lista vacía: el nodo nuevo pasa a ser cabeza y cola.

```text
antes: cabeza = ∅, cola = ∅
después: cabeza ─┐
          cola ──┴──> [nuevo | siguiente: ∅]
```

Lista con un nodo: el anterior último enlaza al nuevo y `cola` avanza.

```text
antes: cabeza ──> [A | ∅] <── cola
después: cabeza ──> [A] ──> [nuevo | ∅] <── cola
```

Lista con varios nodos: solo se actualiza el enlace del último y la referencia `cola`.

```text
antes: cabeza ──> [A] ──> [B] ──> [C | ∅] <── cola
después: cabeza ──> [A] ──> [B] ──> [C] ──> [nuevo | ∅] <── cola
```

### Agregar al inicio

Lista vacía: igual que al agregar al final, ambas referencias apuntan al nodo nuevo.

```text
antes: cabeza = ∅, cola = ∅
después: cabeza ─┐
          cola ──┴──> [nuevo | siguiente: ∅]
```

Lista con un nodo: el nuevo apunta al nodo anterior; `cabeza` avanza al nuevo y `cola` no cambia.

```text
antes: cabeza ──> [A | ∅] <── cola
después: cabeza ──> [nuevo] ──> [A | ∅] <── cola
```

Lista con varios nodos: el nuevo apunta a la cabeza anterior; solo cambia `cabeza`.

```text
antes: cabeza ──> [A] ──> [B] ──> [C | ∅] <── cola
después: cabeza ──> [nuevo] ──> [A] ──> [B] ──> [C | ∅] <── cola
```

## Complejidad de la lista

- `agregarAlFinal(dato)`: **O(1)** tiempo, porque usa directamente `cola`; no recorre nodos.
- `agregarAlInicio(dato)`: **O(1)** tiempo, porque usa directamente `cabeza`; no recorre nodos.
- `recorrer(callback)`: **O(n)** tiempo y **O(1)** espacio adicional, porque visita cada nodo una vez.
- `aArreglo()`: **O(n)** tiempo y **O(n)** espacio para el arreglo resultante.
- `estaVacia()`: **O(1)** tiempo, consulta `tamanio`.
- `obtenerTamanio()`: **O(1)** tiempo, consulta `tamanio`.

## Diseño previo: eliminación de nodos

Al borrar un nodo, el nodo anterior (si existe) debe apuntar al siguiente del eliminado. Si se borra la cabeza, se mueve `cabeza`; si se borra la cola, se mueve `cola`. Los diagramas muestran el estado antes y después.

### Eliminar la cabeza

```text
antes: cabeza ──> [A] ──> [B] ──> [C | ∅] <── cola
eliminar A
después: cabeza ─────────> [B] ──> [C | ∅] <── cola
```

### Eliminar un nodo intermedio

```text
antes: cabeza ──> [A] ──> [B] ──> [C | ∅] <── cola
eliminar B
después: cabeza ──> [A] ─────────> [C | ∅] <── cola
```

### Eliminar la cola

```text
antes: cabeza ──> [A] ──> [B] ──> [C | ∅] <── cola
eliminar C
después: cabeza ──> [A] ──> [B | ∅] <── cola
```

En una lista simplemente enlazada, para eliminar la cola hay que recorrer desde `cabeza` guardando el nodo anterior. La referencia `cola` permite encontrar el último nodo, pero ese nodo no tiene una referencia hacia atrás; se necesita el recorrido para identificar su predecesor y convertirlo en la nueva cola. Por eso `eliminar(condicion)` es **O(n)** en el peor caso, tanto si encuentra la cola como si no existe el dato.

## Complejidad de búsqueda e inserción/eliminación intermedia

- `buscar(condicion)`: **O(n)** tiempo en el peor caso y **O(1)** espacio; puede detenerse en la primera coincidencia.
- `insertarDespuesDe(condicion, dato)`: **O(n)** tiempo para buscar el nodo; insertar una vez encontrado cuesta **O(1)**. Espacio adicional **O(1)**.
- `eliminar(condicion)`: **O(n)** tiempo en el peor caso para hallar el nodo y su anterior; espacio adicional **O(1)**.

## Comparación: lista enlazada y arreglo

Sea **n** la cantidad de atenciones. Para acceder por posición, `k` es el índice solicitado (desde cero). En esta lista simplemente enlazada, `cabeza` y `cola` son referencias directas.

| Operación | Lista enlazada | Arreglo |
| --- | --- | --- |
| Agregar al final | O(1), actualiza `cola` | O(1) amortizado con `push` |
| Agregar al inicio | O(1), mueve `cabeza` | O(n), desplaza los elementos existentes |
| Acceder a la atención número k | O(n), recorre desde `cabeza` hasta k | O(1), acceso directo por índice |
| Buscar por condición | O(n), revisa nodos hasta hallar coincidencia | O(n), revisa elementos hasta hallar coincidencia |
| Eliminar la primera | O(1), mueve `cabeza` al siguiente nodo | O(n), `shift` desplaza los elementos restantes |

El costo de insertar/eliminar por índice puede variar si ya se tiene una referencia al nodo: localizarlo en la lista cuesta O(n), y reconectar enlaces después de localizarlo cuesta O(1). La tabla compara las operaciones generales solicitadas, incluyendo localizar por posición o condición cuando corresponde.

## Cola FIFO de turnos

Después de encolar a Lola, Toby y Mía, y luego llamar a `desencolar()` una vez:

```text
antes del desencolado:
frente ──> [Lola] ──> [Toby] ──> [Mía | ∅] <── final

sale Lola

estado después:
frente ─────────────> [Toby] ──> [Mía | ∅] <── final
```

La cola enlazada guarda referencias directas a `frente` y `final`. Encolar enlaza el nuevo nodo desde `final`; desencolar mueve `frente` al siguiente. Si se extrae el último nodo, ambas referencias quedan en `null`.

### Complejidad por operación

| Operación | Cola enlazada con nodos | Arreglo con `push`/`shift` |
| --- | --- | --- |
| Encolar | O(1), enlaza desde `final` | O(1) amortizado, `push` agrega al final |
| Desencolar | O(1), mueve `frente` | O(n), `shift` desplaza los demás elementos |
| Ver frente | O(1), consulta `frente` | O(1), consulta `[0]` |
| Está vacía | O(1), consulta `frente` | O(1), consulta `length` |
| Tamaño | O(1), consulta contador | O(1), consulta `length` |

### Medición de 100.000 turnos

Medición de una ejecución de `node pruebas/cola.js` en Node.js 26.14.0. Los tiempos dependen del equipo y pueden variar.

| Implementación y operación | Tiempo observado |
| --- | ---: |
| Cola enlazada: encolar 100.000 | 15,107 ms |
| Cola enlazada: desencolar 100.000 | 4,970 ms |
| Arreglo: `push` 100.000 | 5,422 ms |
| Arreglo: `shift` 100.000 | 15.216 ms |

El arreglo encoló más rápido en esta medición, pero desencolar con `shift` tardó mucho más: en cada extracción mueve los elementos restantes. Vaciar n elementos con `shift` acumula O(n²) movimientos; la cola enlazada realiza n operaciones O(1), para O(n) en total. `push` es amortizado O(1), pero no convierte al arreglo en una buena cola FIFO cuando se usa `shift`.

## Simulación de recepción con prioridad

Cálculo manual previo, con el tiempo expresado desde las 8:00. Cada atención ocupa el consultorio durante 20 minutos. Una atención en curso no se interrumpe; al quedar libre el consultorio, se elige primero una urgencia que ya haya llegado. En cada fila, la espera es hora de atención menos hora de llegada.

| Hora | Llegada | Evento / atención | Fin de atención |
| --- | --- | --- | --- |
| 8:00 | Toby, General | Toby inicia de inmediato | 8:20 |
| 8:05 | Max, General | Max espera en generales | — |
| 8:10 | Luna, Urgencia | Luna espera en urgencias | — |
| 8:20 | Simón, General | Toby termina; se elige Luna por prioridad | 8:40 |
| 8:25 | Kira, Urgencia | Kira espera detrás de Luna | — |
| 8:40 | Nala, General | Luna termina; se elige Kira por prioridad | 9:00 |
| 9:00 | Rocky, Urgencia | Kira termina; Rocky acaba de llegar y se elige primero | 9:20 |
| 9:20 | — | Rocky termina; se elige Max, primero en generales | 9:40 |
| 9:40 | — | Max termina; se elige Simón | 10:00 |
| 10:00 | — | Simón termina; se elige Nala | 10:20 |

Orden manual de atención: **Toby, Luna, Kira, Rocky, Max, Simón, Nala**.

| Mascota | Tipo | Llegada | Inicio | Espera |
| --- | --- | --- | --- | ---: |
| Toby | General | 8:00 | 8:00 | 0 min |
| Luna | Urgencia | 8:10 | 8:20 | 10 min |
| Kira | Urgencia | 8:25 | 8:40 | 15 min |
| Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| Max | General | 8:05 | 9:20 | 75 min |
| Simón | General | 8:20 | 9:40 | 80 min |
| Nala | General | 8:40 | 10:00 | 80 min |

Promedio de espera de urgencias: (10 + 15 + 0) / 3 = **8,33 min**. Promedio de espera de generales: (0 + 75 + 80 + 80) / 4 = **58,75 min**.

La simulación del programa coincide con este cálculo manual: mismo orden, mismas horas de inicio y mismos promedios. No se detectó discrepancia, así que no fue necesaria una corrección.

## Pila y edición con deshacer/rehacer

La pila reutiliza `Nodo`: el tope apunta al nodo más reciente, `apilar` enlaza un nodo antes del tope y `desapilar` mueve el tope al siguiente. Así ambas operaciones son O(1), sin redimensionar un arreglo.

### Traza manual de la secuencia

Las pilas se muestran de **tope a base**. La pila de deshacer guarda la acción más reciente arriba; la de rehacer guarda arriba la última acción deshecha. Cada elemento indica la acción original.

| Paso | Acción | Historial de Lola | Pila deshacer (tope → base) | Pila rehacer (tope → base) |
| ---: | --- | --- | --- | --- |
| 1 | Agregar A | A | Agregar A | vacía |
| 2 | Agregar B | A, B | Agregar B; Agregar A | vacía |
| 3 | Eliminar A | B | Eliminar A; Agregar B; Agregar A | vacía |
| 4 | Deshacer | A, B | Agregar B; Agregar A | Eliminar A |
| 5 | Deshacer | A | Agregar A | Agregar B; Eliminar A |
| 6 | Rehacer | A, B | Agregar B; Agregar A | Eliminar A |
| 7 | Agregar C | A, B, C | Agregar C; Agregar B; Agregar A | vacía |
| 8 | Rehacer | A, B, C | Agregar C; Agregar B; Agregar A | vacía |

En el paso 7, la nueva acción **Agregar C** vacía la pila de rehacer. Por eso el paso 8 no cambia el historial. Las acciones de eliminación guardan el índice donde estaba el dato; deshacer lo vuelve a insertar en esa posición para conservar el orden incluso si la atención estaba en medio.

Las operaciones `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` de `Pila` son O(1), porque solo consultan o actualizan el nodo del tope y el contador. Las operaciones auxiliares `insertarEn` y `eliminarEn` de `ListaEnlazada` son O(n), ya que recorren hasta el índice guardado por el editor; permiten restaurar exactamente la posición de una atención al deshacer o rehacer una eliminación.

## Integración del motor v0.2

La simulación registra cada atención al terminar en el historial correcto mediante `Editor`. También simula la atención de Toby registrada por error bajo Max: la acción se deshace, se verifica que el historial equivocado queda vacío y luego se registra bajo Toby. La corrida termina con siete atenciones en siete historiales correctos y muestra el mensaje de sala vacía cuando ya no quedan turnos.

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
| --- | --- | --- | --- |
| `Nodo` | Secuencial | Guarda un dato y una referencia al siguiente nodo | Leer o cambiar `dato`/`siguiente`: O(1) |
| `ListaEnlazada` | Secuencial | Guarda las atenciones de cada mascota en orden | Agregar inicio/final: O(1); recorrer/buscar/eliminar por condición o índice: O(n) |
| `Cola` | FIFO | Mantiene turnos en orden de llegada | Encolar/desencolar/ver frente: O(1) |
| `Pila` | LIFO | Guarda acciones para deshacer y rehacer | Apilar/desapilar/ver tope/vaciar: O(1) |
| `RegistroClinico` | Índice por mascota (`Map`) y lista secuencial | Encuentra el historial y agrega atenciones | Buscar mascota en `Map`: O(1) promedio; agregar al historial: O(1) |
| `Recepcion` | Dos colas FIFO con prioridad | Registra urgencias y generales, llama primero a urgencias | Registrar llegada/llamar siguiente: O(1) |
| `Editor` | Dos pilas LIFO y listas secuenciales | Agrega o elimina atenciones y permite revertir/reaplicar | Agregar/deshacer una adición: O(1); eliminar/deshacer una eliminación por posición: O(n) |

El costo O(n) de ciertas acciones de `Editor` proviene de localizar o restaurar una posición en la lista enlazada; las operaciones de sus pilas siguen siendo O(1).

## Catálogo recursivo: diseño antes de programar

### `contarServicios(categoria)`

- **Caso base implícito:** si no hay subcategorías, el `for...of` no ejecuta llamadas recursivas y se devuelve la cantidad de servicios de la categoría actual.
- **Reducción:** llamar a `contarServicios` para cada subcategoría.
- **Combinación:** sumar los servicios locales y los conteos devueltos por las subcategorías.

### `listarCatalogo(categoria, nivel)`

- **Caso base implícito:** sin subcategorías no hay llamadas adicionales; la función termina después de imprimir la categoría y sus servicios.
- **Reducción:** llamar a la función para cada subcategoría con `nivel + 1`.
- **Combinación:** imprimir categoría y servicios con `' '.repeat(...)` según el nivel; las llamadas imprimen debajo las ramas hijas.

### `profundidad(categoria)`

- **Caso base implícito:** sin subcategorías, el máximo de profundidad hija empieza en cero y la función devuelve `1` por la categoría actual.
- **Reducción:** calcular recursivamente la profundidad de cada subcategoría.
- **Combinación:** devolver `1 +` la mayor profundidad hija.

Las tres funciones usan `for...of` sobre las subcategorías; ninguna depende de una cantidad fija de niveles.

## Traza manual de `contarServicios(Cirugías)`

```text
contarServicios(Cirugías)
├─ servicios locales: 0
├─ contarServicios(Esterilización)
│  ├─ servicios locales: 2 (Gata, Perra)
│  ├─ sin subcategorías → devuelve 2
├─ contarServicios(Limpieza dental)
│  ├─ servicios locales: 1 (Con anestesia)
│  ├─ sin subcategorías → devuelve 1
└─ combinar: 0 + 2 + 1 → devuelve 3
```

El catálogo original tiene **9 servicios** y **3 niveles** de categorías. Al agregar Oftalmología debajo de Especializada, con un servicio, el catálogo queda con **10 servicios** y **4 niveles**. Las mismas funciones producen ambos resultados sin cambios.

## Nuevas funciones recursivas del catálogo

### `buscarServicio(categoria, nombre)`

- **Caso base:** devuelve el servicio local si coincide; si se agotan los servicios y subcategorías, devuelve `null`.
- **Reducción:** después de revisar servicios locales, busca recursivamente en cada subcategoría.
- **Combinación:** devuelve de inmediato el primer resultado distinto de `null`; no visita ramas posteriores cuando ya encontró el servicio.

### `rutaDeServicio(categoria, nombre)`

- **Caso base:** devuelve la ruta al hallar el servicio; si ninguna rama lo contiene, devuelve `null`.
- **Reducción:** busca recursivamente en cada subcategoría y pasa el prefijo de ruta acumulado.
- **Combinación:** ante una coincidencia, concatena los nombres de las categorías y el nombre del servicio en un arreglo.

### `precioPaquete(categoria)` y su suma auxiliar

- **Caso base de la suma:** una categoría sin servicios ni subcategorías suma cero.
- **Reducción:** la suma auxiliar recorre recursivamente cada subcategoría.
- **Combinación:** suma servicios locales y subtotales hijos; la función pública aplica el 10 % una sola vez al total.

### `serviciosEnRango(categoria, min, max)`

- **Caso base:** categoría sin servicios ni subcategorías devuelve un arreglo vacío.
- **Reducción:** busca recursivamente en cada subcategoría.
- **Combinación:** reúne los servicios locales dentro del rango inclusivo con los arreglos devueltos por las ramas.

## Error común: descontar en cada llamada

En **Cirugías**, Esterilización suma $630.000 y Limpieza dental suma $150.000; el total antes del descuento es $780.000. El descuento correcto se aplica una sola vez: $780.000 × 0,9 = **$702.000**.

Si cada llamada recursiva aplica el 10 %, Esterilización devuelve $630.000 × 0,9 = $567.000 y Limpieza dental devuelve $150.000 × 0,9 = $135.000. La categoría Cirugías vuelve a descontar esos subtotales: ($567.000 + $135.000) × 0,9 = **$631.800**, que es incorrecto porque las ramas ya tenían descuento. Por eso la suma recursiva debe ser independiente de la aplicación final del descuento.

## Recursión sobre la lista enlazada

Cada auxiliar recibe un nodo. El caso base es `nodo === null`; cada llamada avanza a `nodo.siguiente`. `imprimirAlReves()` primero llega al final y luego imprime al regresar las llamadas, por eso no necesita una estructura auxiliar explícita.

La prueba comparó las versiones con los historiales de Lola, Toby y Mía. Tamaños, costos y resultados de búsqueda coinciden; la impresión inversa también coincide con la secuencia iterativa invertida.

Al contar recursivamente 100.000 nodos, Node.js produjo `RangeError: Maximum call stack size exceeded`. Aunque el tiempo es O(n), cada nodo agrega un marco a la pila de llamadas: la memoria auxiliar es O(n) y el motor tiene un límite finito de profundidad.

| Operación | Iterativa: tiempo / memoria | Recursiva: tiempo / memoria | Versión oficial |
| --- | --- | --- | --- |
| Tamaño | O(n) / O(1) al contar nodos; `obtenerTamanio()` usa contador O(1) / O(1) | O(n) / O(n) | Contador mantenido: O(1), evita recorrer |
| Suma de costos | O(n) / O(1) con `recorrer` | O(n) / O(n) | Iterativa, evita desbordar la pila |
| Búsqueda | O(n) / O(1) con `buscar` | O(n) / O(n) | Iterativa, misma búsqueda sin pila de llamadas creciente |
| Imprimir al revés | O(n) / O(n) con arreglo o pila auxiliar | O(n) / O(n) en la pila de llamadas | Iterativa para historiales largos; la versión recursiva queda como ejercicio para listas pequeñas |

La recursión expresa con claridad la estructura de nodos y facilita imprimir en orden inverso, pero usa O(n) de pila y puede desbordarse. Para historiales de longitud no acotada, el motor usa el contador o recorridos iterativos.

## Cierre: los 12 MiniRetos

| # | Construcción | Estructura elegida y motivo |
| ---: | --- | --- |
| 1 | Nodo y enlaces manuales | `Nodo`: representa una atención y su referencia siguiente. |
| 2 | Inserción al inicio/final | `ListaEnlazada` con cabeza y cola: agrega en O(1). |
| 3 | Buscar, insertar y eliminar | Lista enlazada: reconecta referencias sin desplazar otros nodos. |
| 4 | Historial por paciente y reporte | `Map` + listas: acceso promedio O(1) al historial de cada mascota. |
| 5 | Turnos de recepción | `Cola` FIFO: conserva orden de llegada y desencola en O(1). |
| 6 | Prioridad de urgencias | Dos colas FIFO: urgencias primero y orden de llegada dentro de cada tipo. |
| 7 | Corrección de acciones | Dos pilas LIFO: deshacer y rehacer la acción más reciente. |
| 8 | Simulación integrada | Cola + editor + listas: conecta llegada, atención y registro clínico. |
| 9 | Catálogo anidado | Recursión: procesa cualquier cantidad de niveles sin profundidad fija. |
| 10 | Rutas, paquetes y rangos | Recursión con retorno temprano y suma auxiliar: encuentra servicios y combina ramas. |
| 11 | Operaciones recursivas en listas | Recursión sobre `siguiente`: muestra el costo O(n) de la pila de llamadas. |
| 12 | Demostración y lanzamiento v1.0 | Módulos separados y pruebas integrales: facilita ejecutar y continuar el motor. |

La demostración final reúne catálogo, prioridad, deshacer/rehacer, historiales y búsqueda. La bitácora conserva además los diagramas, mediciones, trazas y límites observados durante los retos.

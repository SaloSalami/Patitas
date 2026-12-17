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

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

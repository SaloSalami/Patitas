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

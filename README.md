# Patitas Motor v0.1

Motor de historiales clínicos para registrar atenciones veterinarias y generar reportes por mascota. Los historiales conservan el orden de registro y permiten buscar, insertar y eliminar atenciones.

## Estructuras incluidas

- `Nodo`: guarda un dato y la referencia al nodo siguiente.
- `ListaEnlazada`: lista simple con cabeza y cola, inserción al inicio/final, búsqueda, inserción después de un nodo, eliminación y recorrido.
- `Cola`: turnos FIFO con referencias a frente y final.
- `Recepcion`: prioriza urgencias y mantiene dos colas FIFO, una por tipo de atención.
- `RegistroClinico`: usa un `Map` para asociar el nombre de cada mascota con su `ListaEnlazada` de atenciones.
- `src/reporte.js`: carga los datos de Lola, Toby y Mía y reporta sus historiales, cantidad de atenciones, última vacunación y costo total.
- `src/simulacion.js`: simula la recepción con prioridad durante una mañana de atención.

## Requisitos

Node.js.

## Ejecutar

Desde la carpeta del proyecto:

```bash
node src/reporte.js
node src/simulacion.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
```

El reporte clínico muestra totales de $275.000 para Lola, $265.000 para Toby y $280.000 para Mía. La simulación muestra el orden de atención y el tiempo de espera de cada mascota.

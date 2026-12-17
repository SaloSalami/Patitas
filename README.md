# Patitas Motor v0.1

Motor de historiales clínicos para registrar atenciones veterinarias y generar reportes por mascota. Los historiales conservan el orden de registro y permiten buscar, insertar, eliminar y revertir cambios.

## Estructuras incluidas

- `Nodo`: guarda un dato y la referencia al nodo siguiente.
- `ListaEnlazada`: lista simple con cabeza y cola, inserción al inicio/final, búsqueda, inserción y eliminación por condición o posición, y recorrido.
- `Cola`: turnos FIFO con referencias a frente y final.
- `Pila`: estructura LIFO enlazada con nodos.
- `RegistroClinico`: usa un `Map` para asociar el nombre de cada mascota con su `ListaEnlazada` de atenciones.
- `Editor`: envuelve el registro y usa pilas de deshacer y rehacer para revertir acciones.
- `Recepcion`: prioriza urgencias con dos colas FIFO.
- `src/reporte.js`: reporta los historiales de Lola, Toby y Mía.
- `src/simulacion.js`: simula la recepción prioritaria de una mañana.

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
node pruebas/editor.js
```

`pruebas/editor.js` verifica la secuencia de agregar, eliminar, deshacer y rehacer, incluidas las pilas vacías y la regla que borra la pila de rehacer al registrar una acción nueva.

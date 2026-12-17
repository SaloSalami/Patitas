# Patitas Motor v0.2

Motor de historiales clínicos veterinarios. Integra listas enlazadas, colas con prioridad y pilas de acciones para registrar atenciones, simular la recepción y corregir errores con deshacer.

## Estructuras incluidas

- `Nodo` y `ListaEnlazada`: forman historiales secuenciales por mascota.
- `RegistroClinico`: indexa los historiales por mascota con un `Map`.
- `Cola` y `Recepcion`: gestionan turnos FIFO en dos filas; urgencias tienen prioridad.
- `Pila` y `Editor`: registran acciones y permiten deshacer y rehacer cambios en los historiales.
- `src/reporte.js`: reporta los historiales de Lola, Toby y Mía.
- `src/simulacion.js`: reproduce la mañana del sábado, muestra orden y esperas, registra las siete atenciones al terminar y corrige con deshacer un registro asignado a la mascota equivocada.

## Ejecutar

Requiere Node.js. Desde la carpeta del proyecto:

```bash
node src/simulacion.js
```

También puedes ejecutar las pruebas de las estructuras y el reporte clínico:

```bash
node pruebas/cola.js
node pruebas/editor.js
node pruebas/lista.js
node pruebas/nodos.js
node src/reporte.js
```

La simulación informa las horas de llegada y atención, los tiempos de espera y sus promedios. Al final muestra los historiales clínicos actualizados y valida que las siete atenciones quedaron registradas.

# Patitas Motor

Motor de historiales clínicos veterinarios. Integra listas enlazadas, colas con prioridad y pilas de acciones para registrar atenciones, simular la recepción, corregir errores con deshacer y recorrer catálogos de servicios anidados.

## Estructuras incluidas

- `Nodo` y `ListaEnlazada`: forman historiales secuenciales por mascota.
- `RegistroClinico`: indexa los historiales por mascota con un `Map`.
- `Cola` y `Recepcion`: gestionan turnos FIFO en dos filas; urgencias tienen prioridad.
- `Pila` y `Editor`: registran acciones y permiten deshacer y rehacer cambios en historiales.
- `src/reporte.js`: reporta los historiales de Lola, Toby y Mía.
- `src/simulacion.js`: reproduce la mañana del sábado, registra atenciones al terminar y corrige con deshacer un registro asignado a la mascota equivocada.
- `src/catalogo.js`: contiene el catálogo de servicios y funciones recursivas para contarlos, listarlos por jerarquía y calcular la profundidad.

## Ejecutar

Requiere Node.js. Desde la carpeta del proyecto:

```bash
node src/catalogo.js
node src/simulacion.js
node src/reporte.js
```

`src/catalogo.js` muestra primero el catálogo original (9 servicios, 3 niveles), agrega Oftalmología con un servicio y vuelve a mostrar el catálogo actualizado (10 servicios, 4 niveles).

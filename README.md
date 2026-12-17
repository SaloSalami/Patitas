# Patitas Motor

Motor de historiales clínicos veterinarios. Integra listas enlazadas, colas con prioridad y pilas para registrar atenciones, simular la recepción y corregir errores con deshacer. También recorre un catálogo de servicios anidado con funciones recursivas.

## Funcionalidades

- `src/simulacion.js`: simula la recepción, registra las atenciones al terminar y muestra esperas e historiales actualizados.
- `src/reporte.js`: informa los historiales clínicos de Lola, Toby y Mía.
- `src/catalogo.js`: contiene el catálogo y funciones recursivas para contar, listar, buscar, construir rutas, calcular paquetes y filtrar precios.
- `ListaEnlazada`: ofrece recorridos iterativos y versiones recursivas de conteo, suma, búsqueda e impresión inversa. La bitácora compara su costo y documenta el límite de profundidad de llamadas.

## Ejecutar

Requiere Node.js. Desde la carpeta del proyecto:

```bash
node src/catalogo.js
node pruebas/catalogo.js
node src/simulacion.js
node src/reporte.js
node pruebas/recursividad-lista.js
```

La prueba recursiva compara los resultados con los historiales de Lola, Toby y Mía y captura el `RangeError` esperado al recorrer recursivamente 100.000 nodos.

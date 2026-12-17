# Patitas Motor

Motor de historiales clínicos veterinarios. Integra listas enlazadas, colas con prioridad y pilas para registrar atenciones, simular la recepción y corregir errores con deshacer. También recorre un catálogo de servicios anidado con funciones recursivas.

## Funcionalidades

- `src/simulacion.js`: simula la mañana de recepción, registra las atenciones al terminar y muestra esperas e historiales actualizados.
- `src/reporte.js`: informa los historiales clínicos de Lola, Toby y Mía.
- `src/catalogo.js`: contiene el catálogo y funciones para contar, listar, buscar servicios, construir rutas, calcular paquetes con descuento y filtrar precios por rango.

## Ejecutar

Requiere Node.js. Desde la carpeta del proyecto:

```bash
node src/catalogo.js
node pruebas/catalogo.js
node src/simulacion.js
node src/reporte.js
```

El catálogo original tiene 9 servicios. El ejemplo añade Oftalmología y muestra cómo las funciones recursivas incluyen el nuevo nivel sin modificar su código. `pruebas/catalogo.js` verifica búsquedas, rutas, categorías vacías, el paquete de Cirugías ($702.000) y los cinco servicios entre $80.000 y $150.000.

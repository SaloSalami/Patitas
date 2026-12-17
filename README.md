# Patitas Motor v1.0

Motor didáctico para historiales clínicos veterinarios. Integra listas enlazadas, colas FIFO con prioridad, pilas LIFO para deshacer/rehacer y recorridos recursivos del catálogo de servicios.

## Requisitos

Node.js 18 o posterior. El proyecto usa CommonJS y no necesita dependencias externas.

## Obtener y ejecutar

```bash
git clone https://github.com/SaloSalami/Patitas.git
cd Patitas
node demo.js
node pruebas/todo.js
```

`demo.js` presenta cinco secciones: catálogo jerárquico, simulación de la mañana, corrección con deshacer/rehacer, historiales finales y búsqueda de servicio con ruta y precio de paquete. La prueba final imprime `OK` o `FALLA` para cada estructura.

Para ejecutar módulos y pruebas específicas:

```bash
node src/dominio/reporte.js
node src/dominio/catalogo.js
node pruebas/catalogo.js
node pruebas/recursividad-lista.js
```

## Organización

```text
demo.js
src/
  estructuras/  Nodo, ListaEnlazada, Cola, Pila
  dominio/      RegistroClinico, Recepcion, Editor, catálogo, reporte y simulación
pruebas/        pruebas específicas y todo.js
```

## Estructuras y complejidad

`n` representa nodos o elementos visitados, `d` la profundidad del catálogo y `k` los resultados devueltos. El acceso a historiales en `Map` tiene costo promedio O(1).

| Estructura | Operaciones | Complejidad de tiempo y espacio |
| --- | --- | --- |
| `Nodo` | Leer/asignar `dato` y `siguiente` | O(1) / O(1) |
| `ListaEnlazada` | Agregar al inicio/final; consultar vacío o tamaño guardado | O(1) / O(1) |
| `ListaEnlazada` | Buscar, insertar después de condición, eliminar, insertar/eliminar por índice, recorrer | O(n) / O(1) iterativa |
| `ListaEnlazada` | Convertir a arreglo | O(n) / O(n) por el arreglo devuelto |
| `ListaEnlazada` | Conteo, suma, búsqueda e impresión recursivos | O(n) / O(n) en la pila de llamadas |
| `Cola` | Encolar, desencolar, ver frente, vacío y tamaño | O(1) / O(1) |
| `Pila` | Apilar, desapilar, ver tope, vacío, tamaño y vaciar | O(1) / O(1) |
| `RegistroClinico` | Obtener historial por mascota; crear y agregar atención | O(1) promedio / O(1) adicional |
| `Recepcion` | Registrar llegada y llamar siguiente con prioridad | O(1) / O(1) |
| `Editor` | Agregar atención y limpiar pila de rehacer | O(1) / O(1) |
| `Editor` | Eliminar, deshacer o rehacer una atención | O(n) peor caso / O(1) auxiliar |
| Catálogo recursivo | Contar, listar, buscar servicio, construir ruta y precio de paquete | O(n) / O(d) pila; ruta ocupa además O(d) |
| Catálogo recursivo | Filtrar por rango | O(n) / O(d + k), pila y resultados |

La lista mantiene referencias a cabeza y cola y un contador. Las variantes recursivas usan O(n) de pila; en Node.js, recorrer recursivamente 100.000 nodos produce `RangeError: Maximum call stack size exceeded`.

const assert = require('node:assert/strict');
const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require('../src/dominio/catalogo');

const consultas = catalogo.subcategorias[0];
const cirugias = catalogo.subcategorias[1];
const esterilizacion = cirugias.subcategorias[0];
const vacia = { nombre: 'Sin servicios', servicios: [], subcategorias: [] };

// Búsqueda en el primer nivel, el nivel más profundo e inexistente.
assert.equal(buscarServicio(catalogo, 'Consulta general').precio, 60000);
assert.equal(buscarServicio(catalogo, 'Gata').precio, 280000);
assert.equal(buscarServicio(catalogo, 'Peluquería'), null);
assert.equal(buscarServicio(vacia, 'Peluquería'), null);

// La búsqueda retorna al hallar un servicio local sin inspeccionar ramas hijas.
const categoriaConCoincidencia = {
  nombre: 'Prueba',
  servicios: [{ nombre: 'Encontrado', precio: 1 }],
  get subcategorias() {
    throw new Error('La búsqueda recorrió después de hallar el servicio.');
  },
};
assert.equal(buscarServicio(categoriaConCoincidencia, 'Encontrado').nombre, 'Encontrado');

assert.deepEqual(rutaDeServicio(catalogo, 'Consulta general'), [
  'Patitas', 'Consultas', 'Consulta general',
]);
assert.deepEqual(rutaDeServicio(catalogo, 'Gata'), [
  'Patitas', 'Cirugías', 'Esterilización', 'Gata',
]);
assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
assert.equal(rutaDeServicio(vacia, 'Peluquería'), null);

assert.equal(precioPaquete(cirugias), 702000);
assert.equal(precioPaquete(consultas), 351000);
assert.equal(precioPaquete(esterilizacion), 567000);
assert.equal(precioPaquete(vacia), 0);

const enRango = serviciosEnRango(catalogo, 80000, 150000);
assert.deepEqual(enRango.map((servicio) => servicio.nombre), [
  'Consulta a domicilio',
  'Dermatología',
  'Cardiología',
  'Con anestesia',
  'Triple felina',
]);
assert.deepEqual(serviciosEnRango(vacia, 80000, 150000), []);

// La misma recursión encuentra una subcategoría añadida sin modificar funciones.
const extendido = JSON.parse(JSON.stringify(catalogo));
extendido.subcategorias[0].subcategorias[0].subcategorias.push({
  nombre: 'Oftalmología',
  servicios: [{ nombre: 'Consulta oftalmológica', precio: 125000 }],
  subcategorias: [],
});
assert.equal(buscarServicio(extendido, 'Consulta oftalmológica').precio, 125000);
assert.deepEqual(rutaDeServicio(extendido, 'Consulta oftalmológica'), [
  'Patitas', 'Consultas', 'Especializada', 'Oftalmología', 'Consulta oftalmológica',
]);
assert.equal(precioPaquete(extendido.subcategorias[0]), 463500);
assert.ok(serviciosEnRango(extendido, 80000, 150000).some(
  (servicio) => servicio.nombre === 'Consulta oftalmológica',
));

console.log('✓ búsqueda, rutas, paquetes y rango correctos; incluidos casos vacíos y nuevos niveles');

const assert = require('node:assert/strict');

const catalogo = {
  nombre: 'Patitas',
  servicios: [],
  subcategorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta a domicilio', precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: 'Especializada',
          servicios: [
            { nombre: 'Dermatología', precio: 110000 },
            { nombre: 'Cardiología', precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      subcategorias: [
        {
          nombre: 'Esterilización',
          servicios: [
            { nombre: 'Gata', precio: 280000 },
            { nombre: 'Perra', precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: 'Limpieza dental',
          servicios: [{ nombre: 'Con anestesia', precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Vacunas',
      servicios: [
        { nombre: 'Rabia', precio: 45000 },
        { nombre: 'Triple felina', precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const subcategoria of categoria.subcategorias) {
    total += contarServicios(subcategoria);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangriaCategoria = ' '.repeat(nivel * 2);
  console.log(`${sangriaCategoria}${categoria.nombre}`);

  for (const servicio of categoria.servicios) {
    const sangriaServicio = ' '.repeat((nivel + 1) * 2);
    console.log(
      `${sangriaServicio}- ${servicio.nombre}: $${servicio.precio.toLocaleString('es-CO')}`,
    );
  }

  for (const subcategoria of categoria.subcategorias) {
    listarCatalogo(subcategoria, nivel + 1);
  }
}

function profundidad(categoria) {
  let profundidadMaximaHija = 0;
  for (const subcategoria of categoria.subcategorias) {
    profundidadMaximaHija = Math.max(
      profundidadMaximaHija,
      profundidad(subcategoria),
    );
  }
  return 1 + profundidadMaximaHija;
}

if (require.main === module) {
  console.log('Catálogo original:');
  listarCatalogo(catalogo);
  console.log(`Servicios: ${contarServicios(catalogo)}`);
  console.log(`Profundidad: ${profundidad(catalogo)} niveles`);
  assert.equal(contarServicios(catalogo), 9);
  assert.equal(profundidad(catalogo), 3);
  assert.equal(contarServicios(catalogo.subcategorias[1]), 3);

  const categoriaEspecializada = catalogo.subcategorias[0].subcategorias[0];
  categoriaEspecializada.subcategorias.push({
    nombre: 'Oftalmología',
    servicios: [{ nombre: 'Consulta oftalmológica', precio: 125000 }],
    subcategorias: [],
  });

  console.log('\nCatálogo después de agregar Oftalmología:');
  listarCatalogo(catalogo);
  console.log(`Servicios: ${contarServicios(catalogo)}`);
  console.log(`Profundidad: ${profundidad(catalogo)} niveles`);
  assert.equal(contarServicios(catalogo), 10);
  assert.equal(profundidad(catalogo), 4);
  console.log('✓ los conteos y la profundidad se actualizaron con la nueva subcategoría');
}

module.exports = { catalogo, contarServicios, listarCatalogo, profundidad };

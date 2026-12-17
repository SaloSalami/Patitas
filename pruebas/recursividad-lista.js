const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const RegistroClinico = require('../src/dominio/RegistroClinico');

const registros = [
  {
    mascota: 'Lola',
    atenciones: [
      { fecha: '02/02', motivo: 'Vacunación anual', costo: 85000 },
      { fecha: '15/03', motivo: 'Control de peso', costo: 40000 },
      { fecha: '20/05', motivo: 'Limpieza dental', costo: 150000 },
    ],
  },
  {
    mascota: 'Toby',
    atenciones: [
      { fecha: '10/01', motivo: 'Consulta por cojera', costo: 60000 },
      { fecha: '12/01', motivo: 'Radiografía de pata', costo: 120000 },
      { fecha: '05/04', motivo: 'Vacunación anual', costo: 85000 },
    ],
  },
  {
    mascota: 'Mía',
    atenciones: [
      { fecha: '18/02', motivo: 'Esterilización', costo: 280000 },
      { fecha: '25/02', motivo: 'Control posquirúrgico', costo: 0 },
    ],
  },
];

const registro = new RegistroClinico();
for (const { mascota, atenciones } of registros) {
  for (const atencion of atenciones) {
    registro.registrarAtencion(mascota, atencion);
  }
}

function contarIterativamente(lista) {
  let cantidad = 0;
  let actual = lista.cabeza;
  while (actual !== null) {
    cantidad += 1;
    actual = actual.siguiente;
  }
  return cantidad;
}

function costoIterativo(lista) {
  let total = 0;
  lista.recorrer((atencion) => {
    total += atencion.costo;
  });
  return total;
}

for (const { mascota } of registros) {
  const lista = registro.obtenerHistorial(mascota);
  assert.equal(lista.tamanioRecursivo(), contarIterativamente(lista));
  assert.equal(lista.tamanioRecursivo(), lista.obtenerTamanio());
  assert.equal(lista.costoTotalRecursivo(), costoIterativo(lista));

  const condicionVacuna = (atencion) => atencion.motivo.includes('Vacunación');
  assert.deepEqual(lista.buscarRecursivo(condicionVacuna), lista.buscar(condicionVacuna));

  const salidaOriginal = console.log;
  const datosImpresos = [];
  console.log = (dato) => datosImpresos.push(dato);
  try {
    lista.imprimirAlReves();
  } finally {
    console.log = salidaOriginal;
  }
  assert.deepEqual(datosImpresos, lista.aArreglo().reverse());
  console.log(`✓ ${mascota}: tamaño, costo, búsqueda y orden inverso coinciden`);
}

const listaVacia = new ListaEnlazada();
assert.equal(listaVacia.tamanioRecursivo(), 0);
assert.equal(listaVacia.costoTotalRecursivo(), 0);
assert.equal(listaVacia.buscarRecursivo(() => true), null);
assert.doesNotThrow(() => listaVacia.imprimirAlReves());

const listaGrande = new ListaEnlazada();
for (let indice = 0; indice < 100000; indice += 1) {
  listaGrande.agregarAlFinal({ costo: 1 });
}

let errorDePila = null;
try {
  listaGrande.tamanioRecursivo();
} catch (error) {
  errorDePila = error;
}
assert.ok(errorDePila instanceof RangeError, '100.000 nodos exceden el límite de pila recursiva');
console.log(`✓ 100.000 nodos: ${errorDePila.name}: ${errorDePila.message}`);

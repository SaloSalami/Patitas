const assert = require('node:assert/strict');
const Editor = require('../src/dominio/Editor');

const editor = new Editor();
const mascota = 'Lola';
const A = { id: 'A', motivo: 'Atención A', costo: 10 };
const B = { id: 'B', motivo: 'Atención B', costo: 20 };
const C = { id: 'C', motivo: 'Atención C', costo: 30 };

function contenidoPila(pila) {
  const elementos = [];
  let actual = pila._tope;
  while (actual !== null) {
    elementos.push(actual.dato.descripcion);
    actual = actual.siguiente;
  }
  return elementos;
}

function verificar(paso, historialEsperado, deshacerEsperado, rehacerEsperado) {
  const historial = editor.registro.obtenerHistorial(mascota);
  assert.deepEqual(historial === null ? [] : historial.aArreglo(), historialEsperado);
  assert.deepEqual(contenidoPila(editor.pilaDeshacer), deshacerEsperado);
  assert.deepEqual(contenidoPila(editor.pilaRehacer), rehacerEsperado);
  console.log(
    `${paso} | historial: ${historialEsperado.map((dato) => dato.id).join(', ') || 'vacío'} | deshacer: ${deshacerEsperado.join(', ') || 'vacía'} | rehacer: ${rehacerEsperado.join(', ') || 'vacía'}`,
  );
}

assert.equal(editor.deshacer(), false);
assert.equal(editor.rehacer(), false);

editor.agregar(mascota, A);
verificar('1. Agregar A', [A], ['Agregar A'], []);

editor.agregar(mascota, B);
verificar('2. Agregar B', [A, B], ['Agregar B', 'Agregar A'], []);

assert.equal(editor.eliminar(mascota, (atencion) => atencion.id === 'A'), A);
verificar('3. Eliminar A', [B], ['Eliminar A', 'Agregar B', 'Agregar A'], []);

assert.equal(editor.deshacer(), true);
verificar('4. Deshacer', [A, B], ['Agregar B', 'Agregar A'], ['Eliminar A']);

assert.equal(editor.deshacer(), true);
verificar('5. Deshacer', [A], ['Agregar A'], ['Agregar B', 'Eliminar A']);

assert.equal(editor.rehacer(), true);
verificar('6. Rehacer', [A, B], ['Agregar B', 'Agregar A'], ['Eliminar A']);

editor.agregar(mascota, C);
verificar('7. Agregar C', [A, B, C], ['Agregar C', 'Agregar B', 'Agregar A'], []);

assert.equal(editor.rehacer(), false);
verificar('8. Rehacer sin acciones disponibles', [A, B, C], ['Agregar C', 'Agregar B', 'Agregar A'], []);
console.log('✓ la secuencia de deshacer/rehacer conserva el historial esperado');

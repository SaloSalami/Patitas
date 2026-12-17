const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function verificar(lista, esperados, descripcion) {
  const datos = lista.aArreglo();
  assert.deepEqual(datos, esperados, `${descripcion}: orden de datos`);
  assert.equal(lista.obtenerTamanio(), esperados.length, `${descripcion}: tamanio`);
  assert.equal(lista.estaVacia(), esperados.length === 0, `${descripcion}: estaVacia`);

  if (esperados.length === 0) {
    assert.equal(lista.cabeza, null, `${descripcion}: cabeza vacía`);
    assert.equal(lista.cola, null, `${descripcion}: cola vacía`);
  } else {
    assert.equal(lista.cabeza.dato, esperados[0], `${descripcion}: dato de cabeza`);
    assert.equal(lista.cola.dato, esperados[esperados.length - 1], `${descripcion}: dato de cola`);
    assert.equal(lista.cola.siguiente, null, `${descripcion}: cola termina en null`);
  }

  if (esperados.length === 1) {
    assert.equal(lista.cabeza, lista.cola, `${descripcion}: cabeza y cola son el mismo nodo`);
  }

  const recorridos = [];
  lista.recorrer((dato) => recorridos.push(dato));
  assert.deepEqual(recorridos, esperados, `${descripcion}: callback de recorrer`);
}

function casoAgregarAlFinalVacia() {
  const lista = new ListaEnlazada();
  verificar(lista, [], 'final vacía antes');
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'final vacía después');
}

function casoAgregarAlFinalConUno() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'final con uno después de preparar');
  lista.agregarAlFinal('B');
  verificar(lista, ['A', 'B'], 'final con uno después');
}

function casoAgregarAlFinalConVarios() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'final varios después de preparar A');
  lista.agregarAlFinal('B');
  verificar(lista, ['A', 'B'], 'final varios después de preparar B');
  lista.agregarAlFinal('C');
  verificar(lista, ['A', 'B', 'C'], 'final varios después');
}

function casoAgregarAlInicioVacia() {
  const lista = new ListaEnlazada();
  verificar(lista, [], 'inicio vacía antes');
  lista.agregarAlInicio('A');
  verificar(lista, ['A'], 'inicio vacía después');
}

function casoAgregarAlInicioConUno() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'inicio con uno después de preparar');
  lista.agregarAlInicio('B');
  verificar(lista, ['B', 'A'], 'inicio con uno después');
}

function casoAgregarAlInicioConVarios() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'inicio varios después de preparar A');
  lista.agregarAlFinal('B');
  verificar(lista, ['A', 'B'], 'inicio varios después de preparar B');
  lista.agregarAlInicio('C');
  verificar(lista, ['C', 'A', 'B'], 'inicio varios después');
}

const casos = [
  ['agregar al final en lista vacía', casoAgregarAlFinalVacia],
  ['agregar al final con un nodo', casoAgregarAlFinalConUno],
  ['agregar al final con varios nodos', casoAgregarAlFinalConVarios],
  ['agregar al inicio en lista vacía', casoAgregarAlInicioVacia],
  ['agregar al inicio con un nodo', casoAgregarAlInicioConUno],
  ['agregar al inicio con varios nodos', casoAgregarAlInicioConVarios],
];

for (const [descripcion, ejecutar] of casos) {
  ejecutar();
  console.log(`✓ ${descripcion}`);
}

function casoEliminarListaVacia() {
  const lista = new ListaEnlazada();
  verificar(lista, [], 'eliminar vacía antes');
  assert.equal(lista.eliminar((dato) => dato === 'A'), null);
  verificar(lista, [], 'eliminar vacía después');
}

function casoEliminarUnicoNodo() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'eliminar único después de preparar');
  assert.equal(lista.eliminar((dato) => dato === 'A'), 'A');
  verificar(lista, [], 'eliminar único después');
}

function casoEliminarCabeza() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'eliminar cabeza después de preparar A');
  lista.agregarAlFinal('B');
  verificar(lista, ['A', 'B'], 'eliminar cabeza después de preparar B');
  lista.agregarAlFinal('C');
  verificar(lista, ['A', 'B', 'C'], 'eliminar cabeza después de preparar C');
  assert.equal(lista.eliminar((dato) => dato === 'A'), 'A');
  verificar(lista, ['B', 'C'], 'eliminar cabeza después');
}

function casoEliminarCola() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'eliminar cola después de preparar A');
  lista.agregarAlFinal('B');
  verificar(lista, ['A', 'B'], 'eliminar cola después de preparar B');
  lista.agregarAlFinal('C');
  verificar(lista, ['A', 'B', 'C'], 'eliminar cola después de preparar C');
  assert.equal(lista.eliminar((dato) => dato === 'C'), 'C');
  verificar(lista, ['A', 'B'], 'eliminar cola después');
  assert.equal(lista.cola.siguiente, null, 'la nueva cola termina en null');
}

function casoEliminarInexistente() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'eliminar inexistente después de preparar A');
  lista.agregarAlFinal('B');
  verificar(lista, ['A', 'B'], 'eliminar inexistente después de preparar B');
  const cabezaOriginal = lista.cabeza;
  const colaOriginal = lista.cola;
  assert.equal(lista.eliminar((dato) => dato === 'X'), null);
  verificar(lista, ['A', 'B'], 'eliminar inexistente después');
  assert.equal(lista.cabeza, cabezaOriginal, 'cabeza intacta al no encontrar dato');
  assert.equal(lista.cola, colaOriginal, 'cola intacta al no encontrar dato');
}

function casoInsertarDespuesDeCola() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'insertar después de cola tras preparar A');
  lista.agregarAlFinal('B');
  verificar(lista, ['A', 'B'], 'insertar después de cola tras preparar B');
  assert.equal(lista.insertarDespuesDe((dato) => dato === 'B', 'C'), true);
  verificar(lista, ['A', 'B', 'C'], 'insertar después de cola');
  assert.equal(lista.cola.dato, 'C');
}

function casoBuscarEInsertarIntermedio() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificar(lista, ['A'], 'búsqueda e inserción tras preparar A');
  lista.agregarAlFinal('C');
  verificar(lista, ['A', 'C'], 'búsqueda e inserción tras preparar C');
  assert.equal(lista.buscar((dato) => dato === 'C'), 'C');
  assert.equal(lista.buscar((dato) => dato === 'X'), null);
  assert.equal(lista.insertarDespuesDe((dato) => dato === 'A', 'B'), true);
  verificar(lista, ['A', 'B', 'C'], 'insertar en medio');
  assert.equal(lista.insertarDespuesDe((dato) => dato === 'X', 'D'), false);
  verificar(lista, ['A', 'B', 'C'], 'insertar sin coincidencia no cambia lista');
}

const casosBorde = [
  ['eliminar en lista vacía', casoEliminarListaVacia],
  ['eliminar el único nodo', casoEliminarUnicoNodo],
  ['eliminar la cabeza', casoEliminarCabeza],
  ['eliminar la cola', casoEliminarCola],
  ['eliminar un dato inexistente', casoEliminarInexistente],
  ['insertar después de la cola', casoInsertarDespuesDeCola],
  ['buscar e insertar después de un nodo intermedio', casoBuscarEInsertarIntermedio],
];

for (const [descripcion, ejecutar] of casosBorde) {
  ejecutar();
  console.log(`✓ ${descripcion}`);
}

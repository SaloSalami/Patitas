const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada');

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

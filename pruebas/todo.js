const assert = require('node:assert/strict');
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const {
  catalogo,
  contarServicios,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require('../src/dominio/catalogo');
const { simularManana } = require('../src/dominio/simulacion');

let fallas = 0;
function probar(nombre, prueba) {
  try {
    prueba();
    console.log(`${nombre}: OK`);
  } catch (error) {
    fallas += 1;
    console.log(`${nombre}: FALLA (${error.message})`);
  }
}

probar('Nodo: enlace normal y caso inicial', () => {
  const primero = new Nodo('A');
  assert.equal(primero.siguiente, null);
  const segundo = new Nodo('B');
  primero.siguiente = segundo;
  assert.equal(primero.siguiente.dato, 'B');
});

probar('ListaEnlazada: inserción/recorrido y lista vacía', () => {
  const lista = new ListaEnlazada();
  assert.equal(lista.estaVacia(), true);
  assert.equal(lista.eliminar(() => true), null);
  lista.agregarAlFinal('A');
  lista.agregarAlFinal('B');
  assert.deepEqual(lista.aArreglo(), ['A', 'B']);
  assert.equal(lista.obtenerTamanio(), 2);
  assert.equal(lista.eliminar((dato) => dato === 'A'), 'A');
  assert.deepEqual(lista.aArreglo(), ['B']);
});

probar('Cola: FIFO y cola vacía', () => {
  const cola = new Cola();
  assert.equal(cola.desencolar(), null);
  cola.encolar('A');
  cola.encolar('B');
  assert.equal(cola.verFrente(), 'A');
  assert.equal(cola.desencolar(), 'A');
  assert.equal(cola.desencolar(), 'B');
  assert.equal(cola.frente, null);
  assert.equal(cola.final, null);
});

probar('Pila: LIFO y pila vacía', () => {
  const pila = new Pila();
  assert.equal(pila.desapilar(), null);
  pila.apilar('A');
  pila.apilar('B');
  assert.equal(pila.verTope(), 'B');
  assert.equal(pila.desapilar(), 'B');
  assert.equal(pila.desapilar(), 'A');
  assert.equal(pila.estaVacia(), true);
});

probar('RegistroClinico: historial existente e inexistente', () => {
  const registro = new RegistroClinico();
  assert.equal(registro.obtenerHistorial('Lola'), null);
  registro.registrarAtencion('Lola', { motivo: 'Control', costo: 0 });
  assert.equal(registro.obtenerHistorial('Lola').obtenerTamanio(), 1);
});

probar('Recepcion: prioridad FIFO y sala vacía', () => {
  const recepcion = new Recepcion();
  assert.equal(recepcion.llamarSiguiente(), null);
  recepcion.registrarLlegada({ mascota: 'General', tipo: 'General' });
  recepcion.registrarLlegada({ mascota: 'Urgencia 1', tipo: 'Urgencia' });
  recepcion.registrarLlegada({ mascota: 'Urgencia 2', tipo: 'Urgencia' });
  assert.equal(recepcion.llamarSiguiente().mascota, 'Urgencia 1');
  assert.equal(recepcion.llamarSiguiente().mascota, 'Urgencia 2');
  assert.equal(recepcion.llamarSiguiente().mascota, 'General');
  assert.equal(recepcion.llamarSiguiente(), null);
});

probar('Editor: deshacer/rehacer y pilas vacías', () => {
  const editor = new Editor();
  assert.equal(editor.deshacer(), false);
  assert.equal(editor.rehacer(), false);
  editor.agregar('Lola', { id: 'A' });
  assert.equal(editor.deshacer(), true);
  assert.equal(editor.registro.obtenerHistorial('Lola').obtenerTamanio(), 0);
  assert.equal(editor.rehacer(), true);
  assert.equal(editor.registro.obtenerHistorial('Lola').obtenerTamanio(), 1);
  editor.deshacer();
  editor.agregar('Lola', { id: 'B' });
  assert.equal(editor.rehacer(), false);
});

probar('Catálogo: recursión, paquete y categoría vacía', () => {
  const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === 'Cirugías');
  const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };
  assert.equal(contarServicios(catalogo), 9);
  assert.equal(precioPaquete(cirugias), 702000);
  assert.deepEqual(rutaDeServicio(catalogo, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
  assert.equal(buscarServicio(catalogo, 'Peluquería'), null);
  assert.equal(serviciosEnRango(catalogo, 80000, 150000).length, 5);
  assert.equal(contarServicios(vacia), 0);
  assert.equal(buscarServicio(vacia, 'Nada'), null);
  assert.equal(precioPaquete(vacia), 0);
});

probar('Simulación integrada: siete historiales y sala vacía', () => {
  const resultado = simularManana();
  assert.equal(resultado.atenciones.length, 7);
  assert.equal(resultado.errorCorregido, true);
  assert.equal(resultado.salaVacia, true);
  assert.equal(resultado.editor.registro.obtenerHistorial('Toby').obtenerTamanio(), 1);
  assert.equal(resultado.editor.registro.obtenerHistorial('Max').aArreglo()[0].mascota, 'Max');
  let cantidad = 0;
  for (const historial of resultado.editor.registro.historiales.values()) {
    cantidad += historial.obtenerTamanio();
  }
  assert.equal(cantidad, 7);
});

probar('Recursi\u00f3n: resultados y l\u00edmite de pila', () => {
  const listaCorta = new ListaEnlazada();
  listaCorta.agregarAlFinal({ costo: 1, nombre: 'A' });
  listaCorta.agregarAlFinal({ costo: 2, nombre: 'B' });
  assert.equal(listaCorta.tamanioRecursivo(), 2);
  assert.equal(listaCorta.costoTotalRecursivo(), 3);
  assert.equal(listaCorta.buscarRecursivo((dato) => dato.nombre === 'B').nombre, 'B');
  const lista = new ListaEnlazada();
  for (let indice = 0; indice < 100000; indice += 1) {
    lista.agregarAlFinal({ costo: 1 });
  }
  assert.throws(() => lista.tamanioRecursivo(), RangeError);
});

if (fallas > 0) {
  console.log(`Resultado: ${fallas} prueba(s) FALLA`);
  process.exitCode = 1;
} else {
  console.log('Resultado: todas las pruebas OK');
}

const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  // O(1): usa la referencia a cola y no recorre la lista.
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }

    this.tamanio += 1;
  }

  // O(1): usa la referencia a cabeza y no recorre la lista.
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }

    this.tamanio += 1;
  }

  // O(n) tiempo y O(1) espacio adicional.
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n) tiempo y O(n) espacio para los datos devueltos.
  aArreglo() {
    const datos = [];
    this.recorrer((dato) => datos.push(dato));
    return datos;
  }

  // O(1) tiempo.
  estaVacia() {
    return this.tamanio === 0;
  }

  // O(1) tiempo.
  obtenerTamanio() {
    return this.tamanio;
  }
}

module.exports = ListaEnlazada;

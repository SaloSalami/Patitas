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

  // O(n) en el peor caso; devuelve el primer dato que cumple la condición.
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  // O(n) para localizar el nodo; la inserción una vez localizado es O(1).
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      actual = actual.siguiente;
    }

    if (actual === null) {
      return false;
    }

    const nuevo = new Nodo(dato);
    nuevo.siguiente = actual.siguiente;
    actual.siguiente = nuevo;

    if (actual === this.cola) {
      this.cola = nuevo;
    }

    this.tamanio += 1;
    return true;
  }

  // O(n): inserta en una posición y conserva las referencias de cabeza y cola.
  insertarEn(indice, dato) {
    if (!Number.isInteger(indice) || indice < 0 || indice > this.tamanio) {
      throw new RangeError('El índice debe estar entre 0 y tamanio, inclusive.');
    }

    if (indice === 0) {
      this.agregarAlInicio(dato);
      return;
    }
    if (indice === this.tamanio) {
      this.agregarAlFinal(dato);
      return;
    }

    let anterior = this.cabeza;
    for (let posicion = 1; posicion < indice; posicion += 1) {
      anterior = anterior.siguiente;
    }

    const nuevo = new Nodo(dato);
    nuevo.siguiente = anterior.siguiente;
    anterior.siguiente = nuevo;
    this.tamanio += 1;
  }

  // O(n): localiza por índice y reconecta el nodo anterior con el siguiente.
  eliminarEn(indice) {
    if (!Number.isInteger(indice) || indice < 0 || indice >= this.tamanio) {
      return null;
    }

    let anterior = null;
    let actual = this.cabeza;
    for (let posicion = 0; posicion < indice; posicion += 1) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (anterior === null) {
      this.cabeza = actual.siguiente;
    } else {
      anterior.siguiente = actual.siguiente;
    }

    if (actual === this.cola) {
      this.cola = anterior;
    }

    this.tamanio -= 1;
    if (this.tamanio === 0) {
      this.cabeza = null;
      this.cola = null;
    }

    actual.siguiente = null;
    return actual.dato;
  }

  // O(n) en el peor caso; lleva nodo anterior para reconectar la cadena.
  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    if (anterior === null) {
      this.cabeza = actual.siguiente;
    } else {
      anterior.siguiente = actual.siguiente;
    }

    if (actual === this.cola) {
      this.cola = anterior;
    }

    this.tamanio -= 1;
    if (this.tamanio === 0) {
      this.cabeza = null;
      this.cola = null;
    }

    actual.siguiente = null;
    return actual.dato;
  }

  // O(n) tiempo y O(1) espacio adicional.
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n) tiempo y O(n) espacio para el arreglo devuelto.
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

  tamanioRecursivo() {
    return this._contarDesde(this.cabeza);
  }

  _contarDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return 1 + this._contarDesde(nodo.siguiente);
  }

  costoTotalRecursivo() {
    return this._sumarCostoDesde(this.cabeza);
  }

  _sumarCostoDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    const costo = typeof nodo.dato?.costo === 'number' ? nodo.dato.costo : 0;
    return costo + this._sumarCostoDesde(nodo.siguiente);
  }

  buscarRecursivo(condicion) {
    return this._buscarDesde(this.cabeza, condicion);
  }

  _buscarDesde(nodo, condicion) {
    if (nodo === null) {
      return null;
    }
    if (condicion(nodo.dato)) {
      return nodo.dato;
    }
    return this._buscarDesde(nodo.siguiente, condicion);
  }

  imprimirAlReves() {
    this._imprimirAlRevesDesde(this.cabeza);
  }

  _imprimirAlRevesDesde(nodo) {
    if (nodo === null) {
      return;
    }
    this._imprimirAlRevesDesde(nodo.siguiente);
    console.log(nodo.dato);
  }
}

module.exports = ListaEnlazada;

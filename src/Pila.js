const Nodo = require('./Nodo');

class Pila {
  constructor() {
    this._tope = null;
    this._tamanio = 0;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this._tope;
    this._tope = nuevo;
    this._tamanio += 1;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }

    const nodo = this._tope;
    this._tope = nodo.siguiente;
    this._tamanio -= 1;
    nodo.siguiente = null;
    return nodo.dato;
  }

  verTope() {
    return this.estaVacia() ? null : this._tope.dato;
  }

  estaVacia() {
    return this._tope === null;
  }

  tamanio() {
    return this._tamanio;
  }

  vaciar() {
    this._tope = null;
    this._tamanio = 0;
  }
}

module.exports = Pila;

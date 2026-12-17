const Nodo = require('./Nodo');

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this._tamanio = 0;
  }

  encolar(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }

    this._tamanio += 1;
  }

  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    const nodoEliminado = this.frente;
    this.frente = nodoEliminado.siguiente;
    this._tamanio -= 1;

    if (this.frente === null) {
      this.final = null;
    }

    nodoEliminado.siguiente = null;
    return nodoEliminado.dato;
  }

  verFrente() {
    return this.estaVacia() ? null : this.frente.dato;
  }

  estaVacia() {
    return this.frente === null;
  }

  tamanio() {
    return this._tamanio;
  }
}

module.exports = Cola;

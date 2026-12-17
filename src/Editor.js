const Pila = require('./Pila');
const RegistroClinico = require('./RegistroClinico');

class Editor {
  constructor(registro = new RegistroClinico()) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    const historial = this.registro.obtenerHistorial(mascota);
    const indice = historial === null ? 0 : historial.obtenerTamanio();

    this.registro.registrarAtencion(mascota, atencion);
    this._vaciarPila(this.pilaRehacer);
    this.pilaDeshacer.apilar({
      tipo: 'agregar',
      mascota,
      atencion,
      indice,
      descripcion: `Agregar ${atencion.id ?? atencion.motivo ?? 'atención'}`,
    });
    return atencion;
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }

    let actual = historial.cabeza;
    let indice = 0;
    while (actual !== null && !condicion(actual.dato)) {
      actual = actual.siguiente;
      indice += 1;
    }
    if (actual === null) {
      return null;
    }

    const atencion = historial.eliminarEn(indice);
    this._vaciarPila(this.pilaRehacer);
    this.pilaDeshacer.apilar({
      tipo: 'eliminar',
      mascota,
      atencion,
      indice,
      descripcion: `Eliminar ${atencion.id ?? atencion.motivo ?? 'atención'}`,
    });
    return atencion;
  }

  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (accion === null) {
      return false;
    }

    const historial = this.registro.obtenerHistorial(accion.mascota);
    if (accion.tipo === 'agregar') {
      historial.eliminarEn(accion.indice);
    } else {
      historial.insertarEn(accion.indice, accion.atencion);
    }

    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (accion === null) {
      return false;
    }

    let historial = this.registro.obtenerHistorial(accion.mascota);
    if (historial === null) {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
      historial = this.registro.obtenerHistorial(accion.mascota);
    } else if (accion.tipo === 'agregar') {
      historial.insertarEn(accion.indice, accion.atencion);
    } else {
      historial.eliminarEn(accion.indice);
    }

    this.pilaDeshacer.apilar(accion);
    return true;
  }

  _vaciarPila(pila) {
    while (!pila.estaVacia()) {
      pila.desapilar();
    }
  }
}

module.exports = Editor;

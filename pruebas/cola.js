const assert = require('node:assert/strict');
const Cola = require('../src/estructuras/Cola');

const turnos = [
  { mascota: 'Lola', tutor: null, horaLlegada: '09:00', motivo: 'Vacunación' },
  { mascota: 'Toby', tutor: null, horaLlegada: '09:05', motivo: 'Cojera' },
  { mascota: 'Mía', tutor: null, horaLlegada: '09:10', motivo: 'Control' },
  { mascota: 'Max', tutor: null, horaLlegada: '09:15', motivo: 'Consulta' },
  { mascota: 'Nina', tutor: null, horaLlegada: '09:20', motivo: 'Vacunación' },
];

const cola = new Cola();
assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.verFrente(), null);
assert.equal(cola.desencolar(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

for (const turno of turnos) {
  cola.encolar(turno);
}

assert.equal(cola.estaVacia(), false);
assert.equal(cola.tamanio(), turnos.length);
assert.equal(cola.verFrente(), turnos[0]);
assert.equal(cola.frente.dato, turnos[0]);
assert.equal(cola.final.dato, turnos[turnos.length - 1]);

for (const turno of turnos) {
  assert.equal(cola.desencolar(), turno, 'la cola respeta FIFO');
}

assert.equal(cola.tamanio(), 0);
assert.equal(cola.estaVacia(), true);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.desencolar(), null);
console.log('✓ cinco turnos atendidos en orden FIFO y casos de cola vacía correctos');

// Comparación operativa de 100.000 encolados y desencolados.
const cantidad = 100000;
const turnoMedicion = {
  mascota: 'Turno de medición',
  tutor: 'Tutor',
  horaLlegada: '10:00',
  motivo: 'Prueba de rendimiento',
};
const colaMedicion = new Cola();
console.time('Cola enlazada: encolar 100.000');
for (let i = 0; i < cantidad; i += 1) {
  colaMedicion.encolar(turnoMedicion);
}
console.timeEnd('Cola enlazada: encolar 100.000');
console.time('Cola enlazada: desencolar 100.000');
for (let i = 0; i < cantidad; i += 1) {
  colaMedicion.desencolar();
}
console.timeEnd('Cola enlazada: desencolar 100.000');

const arregloMedicion = [];
console.time('Arreglo push: encolar 100.000');
for (let i = 0; i < cantidad; i += 1) {
  arregloMedicion.push(turnoMedicion);
}
console.timeEnd('Arreglo push: encolar 100.000');
console.time('Arreglo shift: desencolar 100.000');
for (let i = 0; i < cantidad; i += 1) {
  arregloMedicion.shift();
}
console.timeEnd('Arreglo shift: desencolar 100.000');
assert.equal(colaMedicion.tamanio(), 0);
assert.equal(arregloMedicion.length, 0);

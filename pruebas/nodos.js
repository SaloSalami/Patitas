const Nodo = require('../src/estructuras/Nodo');

// Atenciones clínicas de Lola, gata de 4 años.
const vacunacion = new Nodo({
  fecha: '02/02',
  motivo: 'Vacunación',
  veterinario: 'Dra. Ríos',
  costo: 85000,
});
const controlPeso = new Nodo({
  fecha: '15/03',
  motivo: 'Control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000,
});
const limpiezaDental = new Nodo({
  fecha: '20/05',
  motivo: 'Limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000,
});

// Enlaces manuales en orden cronológico.
vacunacion.siguiente = controlPeso;
controlPeso.siguiente = limpiezaDental;
const cabeza = vacunacion;

function imprimirAtencion(atencion) {
  console.log(
    `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${atencion.costo.toLocaleString('es-CO')}`,
  );
}

console.log('Historial clínico de Lola:');
let actual = cabeza;
while (actual !== null) {
  imprimirAtencion(actual.dato);
  actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Costo total: $${total.toLocaleString('es-CO')}`);

// Demostración: se pierde el enlace que lleva a las atenciones posteriores.
vacunacion.siguiente = null;
console.log('\nRecorrido después de perder el enlace del primer nodo:');
actual = cabeza;
while (actual !== null) {
  imprimirAtencion(actual.dato);
  actual = actual.siguiente;
}

const { listarCatalogo, catalogo, buscarServicio, rutaDeServicio, precioPaquete } = require('./src/dominio/catalogo');
const { simularManana, formatoHora } = require('./src/dominio/simulacion');

const resultado = simularManana();
const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === 'Cirugías');
const servicioGata = buscarServicio(catalogo, 'Gata');

console.log('1. Catálogo de servicios');
listarCatalogo(catalogo);

console.log('\n2. Simulación de la mañana con prioridad de urgencias');
for (const { turno, minutosAtencion, espera } of resultado.atenciones) {
  console.log(
    `${turno.mascota} (${turno.tipo}) | llegó ${turno.horaLlegada} | atención ${formatoHora(minutosAtencion)} | espera ${espera} min`,
  );
}
for (const tipo of ['Urgencia', 'General']) {
  console.log(`Espera promedio ${tipo.toLowerCase()}: ${resultado.promedios[tipo].toFixed(2)} min`);
}
console.log(resultado.salaVacia ? 'Sala vacía: no hay turnos pendientes.' : 'Quedan turnos pendientes.');

console.log('\n3. Corrección con deshacer y rehacer');
for (const paso of resultado.correccion) {
  console.log(`- ${paso}`);
}

console.log('\n4. Historiales finales');
const mascotas = new Set(resultado.atenciones.map(({ turno }) => turno.mascota));
for (const mascota of mascotas) {
  const historial = resultado.editor.registro.obtenerHistorial(mascota);
  const cantidad = historial.obtenerTamanio();
  const etiquetaAtenciones = cantidad === 1 ? 'atenci\u00f3n' : 'atenciones';
  console.log(`${mascota} (${cantidad} ${etiquetaAtenciones}):`);
  historial.recorrer((atencion) => {
    console.log(`  ${atencion.horaAtencion} | ${atencion.tipo} | ${atencion.motivo}`);
  });
}

console.log('\n5. Búsqueda de servicio, ruta y precio de paquete');
if (servicioGata === null || cirugias === undefined) {
  throw new Error('No se encontró el servicio Gata o la categoría Cirugías.');
}
console.log(`Servicio: ${servicioGata.nombre} — $${servicioGata.precio.toLocaleString('es-CO')}`);
console.log(`Ruta: ${rutaDeServicio(catalogo, servicioGata.nombre).join(' › ')}`);
console.log(`Paquete Cirugías con 10 % de descuento: $${precioPaquete(cirugias).toLocaleString('es-CO')}`);

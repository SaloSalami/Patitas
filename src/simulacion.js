const Recepcion = require('./Recepcion');

const DURACION_ATENCION = 20;
const llegadas = [
  { horaLlegada: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { horaLlegada: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { horaLlegada: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { horaLlegada: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { horaLlegada: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { horaLlegada: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { horaLlegada: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' },
].map((turno) => {
  const [hora, minuto] = turno.horaLlegada.split(':').map(Number);
  return {
    ...turno,
    tutor: 'No especificado',
    minutosDesdeLasOcho: (hora - 8) * 60 + minuto,
  };
});

function formatoHora(minutosDesdeLasOcho) {
  const totalMinutos = 8 * 60 + minutosDesdeLasOcho;
  const hora = Math.floor(totalMinutos / 60);
  const minuto = totalMinutos % 60;
  return `${hora}:${String(minuto).padStart(2, '0')}`;
}

const recepcion = new Recepcion();
const atenciones = [];
const esperas = {
  Urgencia: { total: 0, cantidad: 0 },
  General: { total: 0, cantidad: 0 },
};

let indiceLlegada = 0;
let minutoActual = 0;
let finAtencion = null;

while (indiceLlegada < llegadas.length || finAtencion !== null) {
  const proximaLlegada = indiceLlegada < llegadas.length
    ? llegadas[indiceLlegada].minutosDesdeLasOcho
    : Infinity;
  const proximoFin = finAtencion === null ? Infinity : finAtencion;
  minutoActual = Math.min(proximaLlegada, proximoFin);

  // Registrar llegadas primero permite dar prioridad a una urgencia que llega
  // justo cuando termina la atención anterior.
  while (
    indiceLlegada < llegadas.length
    && llegadas[indiceLlegada].minutosDesdeLasOcho === minutoActual
  ) {
    recepcion.registrarLlegada(llegadas[indiceLlegada]);
    indiceLlegada += 1;
  }

  if (finAtencion === minutoActual) {
    finAtencion = null;
  }

  if (finAtencion === null) {
    const turno = recepcion.llamarSiguiente();
    if (turno !== null) {
      const espera = minutoActual - turno.minutosDesdeLasOcho;
      atenciones.push({
        turno,
        minutosAtencion: minutoActual,
        espera,
      });
      esperas[turno.tipo].total += espera;
      esperas[turno.tipo].cantidad += 1;
      finAtencion = minutoActual + DURACION_ATENCION;
    }
  }
}

console.log('Simulación de recepción (cada atención dura 20 minutos)');
for (const { turno, minutosAtencion, espera } of atenciones) {
  console.log(
    `${turno.mascota} (${turno.tipo}) | llegada ${turno.horaLlegada} | atención ${formatoHora(minutosAtencion)} | espera ${espera} min | ${turno.motivo}`,
  );
}

for (const tipo of ['Urgencia', 'General']) {
  const grupo = esperas[tipo];
  const promedio = grupo.cantidad === 0 ? 0 : grupo.total / grupo.cantidad;
  console.log(`Espera promedio ${tipo.toLowerCase()}: ${promedio.toFixed(2)} min`);
}

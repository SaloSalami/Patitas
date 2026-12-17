const Editor = require('./Editor');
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
    tutor: null,
    minutosDesdeLasOcho: (hora - 8) * 60 + minuto,
  };
});

function formatoHora(minutosDesdeLasOcho) {
  const totalMinutos = 8 * 60 + minutosDesdeLasOcho;
  const hora = Math.floor(totalMinutos / 60);
  const minuto = totalMinutos % 60;
  return `${hora}:${String(minuto).padStart(2, '0')}`;
}

function simularManana() {
  const recepcion = new Recepcion();
  const editor = new Editor();
  const atenciones = [];
  const correccion = [];
  const esperas = {
    Urgencia: { total: 0, cantidad: 0 },
    General: { total: 0, cantidad: 0 },
  };

  let indiceLlegada = 0;
  let minutoActual = 0;
  let finAtencion = null;
  let turnoEnAtencion = null;
  let errorCorregido = false;
  let salaVacia = false;

  while (indiceLlegada < llegadas.length || finAtencion !== null) {
    const proximaLlegada = indiceLlegada < llegadas.length
      ? llegadas[indiceLlegada].minutosDesdeLasOcho
      : Infinity;
    const proximoFin = finAtencion === null ? Infinity : finAtencion;
    minutoActual = Math.min(proximaLlegada, proximoFin);

    while (
      indiceLlegada < llegadas.length
      && llegadas[indiceLlegada].minutosDesdeLasOcho === minutoActual
    ) {
      recepcion.registrarLlegada(llegadas[indiceLlegada]);
      indiceLlegada += 1;
    }

    if (finAtencion === minutoActual) {
      const atencion = {
        mascota: turnoEnAtencion.mascota,
        horaLlegada: turnoEnAtencion.horaLlegada,
        horaAtencion: formatoHora(minutoActual),
        tipo: turnoEnAtencion.tipo,
        motivo: turnoEnAtencion.motivo,
      };

      if (!errorCorregido && turnoEnAtencion.mascota === 'Toby') {
        editor.agregar('Max', atencion);
        correccion.push('Error: la atención de Toby quedó registrada bajo Max.');

        if (!editor.deshacer()) {
          throw new Error('No se pudo deshacer el registro equivocado.');
        }
        const historialEquivocado = editor.registro.obtenerHistorial('Max');
        if (historialEquivocado === null || !historialEquivocado.estaVacia()) {
          throw new Error('El historial equivocado no quedó vacío.');
        }
        correccion.push('Deshacer: el historial equivocado de Max queda vacío.');

        editor.agregar('Toby', atencion);
        correccion.push('Agregar: la atención se registra correctamente bajo Toby.');
        if (!editor.deshacer()) {
          throw new Error('No se pudo comprobar el deshacer de la atención correcta.');
        }
        correccion.push('Deshacer: se retira temporalmente la atención correcta.');
        if (!editor.rehacer()) {
          throw new Error('No se pudo rehacer la atención correcta.');
        }
        correccion.push('Rehacer: se restaura la atención correcta de Toby.');
        errorCorregido = true;
      } else {
        editor.agregar(turnoEnAtencion.mascota, atencion);
      }

      turnoEnAtencion = null;
      finAtencion = null;
    }

    if (finAtencion === null) {
      const turno = recepcion.llamarSiguiente();
      if (turno !== null) {
        const espera = minutoActual - turno.minutosDesdeLasOcho;
        atenciones.push({ turno, minutosAtencion: minutoActual, espera });
        esperas[turno.tipo].total += espera;
        esperas[turno.tipo].cantidad += 1;
        turnoEnAtencion = turno;
        finAtencion = minutoActual + DURACION_ATENCION;
      } else if (indiceLlegada === llegadas.length) {
        salaVacia = true;
      }
    }
  }

  const salaVaciaAlFinal = recepcion.llamarSiguiente() === null;
  const promedios = {};
  for (const tipo of ['Urgencia', 'General']) {
    const grupo = esperas[tipo];
    promedios[tipo] = grupo.cantidad === 0 ? 0 : grupo.total / grupo.cantidad;
  }

  return {
    atenciones,
    correccion,
    editor,
    esperas,
    promedios,
    errorCorregido,
    salaVacia: salaVacia || salaVaciaAlFinal,
  };
}

module.exports = {
  llegadas: llegadas.map(({ minutosDesdeLasOcho, ...turno }) => turno),
  formatoHora,
  simularManana,
};

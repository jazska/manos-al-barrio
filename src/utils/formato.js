const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function formatearFecha(fechaTexto) {
  const [anio, mes, dia] = fechaTexto.split('-').map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  return `${DIAS[fecha.getDay()]} ${dia} ${MESES[mes - 1]}`;
}

export function formatearHorario(horaInicio, horaFin) {
  const quitarCero = (hora) => hora.replace(/^0/, '');
  return `${quitarCero(horaInicio)} – ${quitarCero(horaFin)}`;
}

export function fechaDeHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

const DIAS_LARGOS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MESES_LARGOS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

export function formatearFechaLarga(fechaTexto) {
  const [anio, mes, dia] = fechaTexto.slice(0, 10).split('-').map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  return `${DIAS_LARGOS[fecha.getDay()]} ${dia} de ${MESES_LARGOS[mes - 1]} de ${anio}`;
}

export function formatearHorarioConDuracion(horaInicio, horaFin) {
  const quitarCero = (hora) => hora.replace(/^0/, '');
  const aMinutos = (hora) => {
    const [horas, minutos] = hora.split(':').map(Number);
    return horas * 60 + minutos;
  };
  const horas = (aMinutos(horaFin) - aMinutos(horaInicio)) / 60;
  const duracion = Number.isInteger(horas) ? ` (${horas} ${horas === 1 ? 'hora' : 'horas'})` : '';
  return `${quitarCero(horaInicio)} a ${quitarCero(horaFin)}${duracion}`;
}

export function formatearFechaPublicacion(marcaDeTiempo) {
  if (!marcaDeTiempo) return '';
  const fecha = new Date(marcaDeTiempo);
  return `${fecha.getDate()} de ${MESES_LARGOS[fecha.getMonth()]} de ${fecha.getFullYear()}`;
}

export function fechaMasDias(dias) {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + dias);
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

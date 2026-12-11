import { CATEGORIAS, COMUNAS } from '../data/opciones';
import { fechaDeHoy, fechaMasDias } from './formato';

export function validarJornada(valores) {
  const errores = {};

  const titulo = valores.titulo.trim();
  if (titulo.length < 5) errores.titulo = 'El título debe tener al menos 5 caracteres';
  else if (titulo.length > 80) errores.titulo = 'El título puede tener máximo 80 caracteres';

  if (!CATEGORIAS.includes(valores.categoria)) errores.categoria = 'Elige un tipo de jornada';
  if (!COMUNAS.includes(valores.comuna)) errores.comuna = 'Elige una comuna o un corregimiento';

  const lugar = valores.lugar.trim();
  if (lugar === '') errores.lugar = 'Escribe dónde se reúnen las personas';
  else if (lugar.length > 120) errores.lugar = 'El lugar puede tener máximo 120 caracteres';

  if (valores.fecha === '') errores.fecha = 'Elige la fecha de la jornada';
  else if (valores.fecha < fechaDeHoy()) errores.fecha = 'La fecha debe ser hoy o una fecha futura';
  else if (valores.fecha > fechaMasDias(60)) errores.fecha = 'La fecha puede ser máximo 60 días adelante';

  const cupo = Number(valores.cupo);
  if (valores.cupo === '' || !Number.isInteger(cupo) || cupo < 1 || cupo > 200) {
    errores.cupo = 'El cupo debe ser un número entero entre 1 y 200';
  }

  if (valores.horaInicio === '') errores.horaInicio = 'Elige la hora de inicio';
  if (valores.horaFin === '') errores.horaFin = 'Elige la hora de fin';
  else if (valores.horaInicio !== '' && valores.horaFin <= valores.horaInicio) {
    errores.horaFin = 'La hora de fin debe ser mayor que la de inicio';
  }

  if (valores.descripcion.trim() === '') errores.descripcion = 'Escribe qué se hará y qué deben llevar';
  else if (valores.descripcion.length > 500) errores.descripcion = 'La descripción puede tener máximo 500 caracteres';

  return errores;
}

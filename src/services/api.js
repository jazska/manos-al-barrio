import { jornadasEjemplo } from '../data/jornadasEjemplo';


let jornadas = jornadasEjemplo.map((jornada) => ({ ...jornada }));

const RETRASO_MS = 300;
function esperar() {
  return new Promise((resolve) => setTimeout(resolve, RETRASO_MS));
}


export async function obtenerJornadas() {
  await esperar();
  return jornadas.map((jornada) => ({ ...jornada }));
}

/** Una jornada por su id (P4 Detalle y P5 Editar). Lanza error si no existe. */
export async function obtenerJornada(id) {
  await esperar();
  const jornada = jornadas.find((j) => j.id === String(id));
  if (!jornada) {
    throw new Error('No encontramos esa jornada.');
  }
  return { ...jornada };
}

export async function crearJornada(datos) {
  await esperar();
  // El id lo pone "el servidor", no el formulario (MongoDB hará lo mismo).
  const nueva = { ...datos, id: String(Date.now()) };
  jornadas.push(nueva);
  return { ...nueva };
}

export async function actualizarJornada(id, datos) {
  await esperar();
  const indice = jornadas.findIndex((j) => j.id === String(id));
  if (indice === -1) {
    throw new Error('No encontramos esa jornada para actualizarla.');
  }
  // Mezcla lo que había con lo nuevo; el id nunca cambia.
  jornadas[indice] = { ...jornadas[indice], ...datos, id: jornadas[indice].id };
  return { ...jornadas[indice] };
}


export async function eliminarJornada(id) {
  await esperar();
  const existe = jornadas.some((j) => j.id === String(id));
  if (!existe) {
    throw new Error('No encontramos esa jornada para eliminarla.');
  }
  jornadas = jornadas.filter((j) => j.id !== String(id));
}


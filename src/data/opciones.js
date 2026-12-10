export const CATEGORIAS = [
  'Ambiental',
  'Animal',
  'Social',
  'Educativa',
  'Cultural',
  'Deportiva',
];

export const COMUNAS = [
  'Comuna 1 · Popular',
  'Comuna 2 · Santa Cruz',
  'Comuna 3 · Manrique',
  'Comuna 4 · Aranjuez',
  'Comuna 5 · Castilla',
  'Comuna 6 · Doce de Octubre',
  'Comuna 7 · Robledo',
  'Comuna 8 · Villa Hermosa',
  'Comuna 9 · Buenos Aires',
  'Comuna 10 · La Candelaria',
  'Comuna 11 · Laureles-Estadio',
  'Comuna 12 · La América',
  'Comuna 13 · San Javier',
  'Comuna 14 · El Poblado',
  'Comuna 15 · Guayabal',
  'Comuna 16 · Belén',
  'Corregimiento 50 · San Sebastián de Palmitas',
  'Corregimiento 60 · San Cristóbal',
  'Corregimiento 70 · Altavista',
  'Corregimiento 80 · San Antonio de Prado',
  'Corregimiento 90 · Santa Elena',
];

function crearHoras(desde, hasta) {
  const horas = [];
  for (let hora = desde; hora <= hasta; hora++) {
    horas.push({ valor: `${String(hora).padStart(2, '0')}:00`, texto: `${hora}:00` });
  }
  return horas;
}

export const HORAS_INICIO = crearHoras(6, 21);
export const HORAS_FIN = crearHoras(7, 22);

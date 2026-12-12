import { useCallback, useEffect, useState } from 'react';

// Guardamos en este navegador el token de edición de cada jornada que la persona publicó.
const CLAVE_TOKENS = 'mab:tokensEdicion';

function leerTokens() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_TOKENS)) || {};
  } catch {
    return {};
  }
}

function guardarToken(id, token) {
  const tokens = leerTokens();
  tokens[id] = token;
  localStorage.setItem(CLAVE_TOKENS, JSON.stringify(tokens));
}

function borrarToken(id) {
  const tokens = leerTokens();
  delete tokens[id];
  localStorage.setItem(CLAVE_TOKENS, JSON.stringify(tokens));
}

function cabecerasEdicion(id) {
  const token = leerTokens()[id];
  return token ? { 'X-Token-Edicion': token } : {};
}

async function pedir(url, opciones = {}) {
  let respuesta;
  try {
    respuesta = await fetch(url, {
      ...opciones,
      headers: {
        ...(opciones.body ? { 'Content-Type': 'application/json' } : {}),
        ...opciones.headers,
      },
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error('No se pudo conectar con el servidor. ¿Está encendido?', { cause: err });
  }

  const cuerpo = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    const error = new Error(cuerpo?.error ?? `Error ${respuesta.status} del servidor.`);
    error.estado = respuesta.status;
    error.errores = cuerpo?.errores ?? {};
    throw error;
  }
  return cuerpo;
}

export function useCrud(url) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const leer = useCallback(
    async (signal) => {
      setItems(await pedir(url, { signal }));
    },
    [url]
  );

  useEffect(() => {
    const control = new AbortController();

    async function cargar() {
      try {
        await leer(control.signal);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!control.signal.aborted) setLoading(false);
      }
    }
    cargar();

    return () => control.abort();
  }, [leer]);

  async function refrescar() {
    try {
      setError('');
      await leer();
    } catch (err) {
      setError(err.message);
    }
  }

  async function crear(datos) {
    const { tokenEdicion, ...creada } = await pedir(url, { method: 'POST', body: JSON.stringify(datos) });
    if (tokenEdicion) guardarToken(creada.id, tokenEdicion);
    await refrescar();
    return creada;
  }

  async function actualizar(id, datos) {
    const actualizada = await pedir(`${url}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: cabecerasEdicion(id),
      body: JSON.stringify(datos),
    });
    await refrescar();
    return actualizada;
  }

  async function eliminar(id) {
    await pedir(`${url}/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: cabecerasEdicion(id),
    });
    borrarToken(id);
    refrescar();
  }

  const puedeEditar = useCallback((id) => Boolean(leerTokens()[id]), []);

  return { items, loading, error, crear, actualizar, eliminar, puedeEditar };
}

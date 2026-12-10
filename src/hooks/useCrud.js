import { useCallback, useEffect, useState } from 'react';

async function pedir(url, opciones = {}) {
  let respuesta;
  try {
    respuesta = await fetch(url, {
      headers: opciones.body ? { 'Content-Type': 'application/json' } : undefined,
      ...opciones,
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
    const creada = await pedir(url, { method: 'POST', body: JSON.stringify(datos) });
    await refrescar();
    return creada;
  }

  async function actualizar(id, datos) {
    const actualizada = await pedir(`${url}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    });
    await refrescar();
    return actualizada;
  }

  async function eliminar(id) {
    await pedir(`${url}/${encodeURIComponent(id)}`, { method: 'DELETE' });
    refrescar();
  }

  return { items, loading, error, crear, actualizar, eliminar };
}

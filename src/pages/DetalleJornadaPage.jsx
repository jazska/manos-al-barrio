import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ConfirmarEliminar from '../components/ConfirmarEliminar';
import {
  formatearFechaLarga,
  formatearHorarioConDuracion,
  formatearFechaPublicacion,
} from '../utils/formato';
import './DetalleJornadaPage.css';

function DetalleJornadaPage({ items, loading, error, onEliminar, puedeEditar }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [confirmando, setConfirmando] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const [errorEliminar, setErrorEliminar] = useState('');

  function cancelar() {
    setConfirmando(false);
    setErrorEliminar('');
  }

  async function eliminar() {
    setEliminando(true);
    setErrorEliminar('');
    try {
      await onEliminar(id);
      navigate('/jornadas', { state: { aviso: 'Jornada eliminada' } });
    } catch (err) {
      setErrorEliminar(err.message);
      setEliminando(false);
    }
  }

  const jornada = items.find((j) => j.id === id);

  if (loading) {
    return <p className='container detalle__mensaje'>Cargando jornada…</p>;
  }

  if (!jornada) {
    return (
      <section className='container detalle__mensaje'>
        <p role='alert'>{error || 'No encontramos esa jornada. Puede que ya se haya eliminado.'}</p>
        <Link to='/jornadas' className='boton'>Volver a jornadas</Link>
      </section>
    );
  }

  const publicada = formatearFechaPublicacion(jornada.createdAt);
  const personas = jornada.cupo === 1 ? 'persona' : 'personas';

  return (
    <article className='container detalle'>
      <Link to='/jornadas' className='detalle__volver'>← Volver a jornadas</Link>

      <div className='detalle__layout'>
        <div className='detalle__principal'>
          <span className='detalle__categoria' data-categoria={jornada.categoria}>
            {jornada.categoria}
          </span>
          <h1 className='detalle__titulo'>{jornada.titulo}</h1>

          <dl className='detalle__datos'>
            <div className='detalle__dato'>
              <dt>Fecha</dt>
              <dd>{formatearFechaLarga(jornada.fecha)}</dd>
            </div>
            <div className='detalle__dato'>
              <dt>Horario</dt>
              <dd>{formatearHorarioConDuracion(jornada.horaInicio, jornada.horaFin)}</dd>
            </div>
            <div className='detalle__dato'>
              <dt>Comuna</dt>
              <dd>{jornada.comuna}</dd>
            </div>
            <div className='detalle__dato'>
              <dt>Punto de encuentro</dt>
              <dd>{jornada.lugar}</dd>
            </div>
            <div className='detalle__dato detalle__dato--solo-movil'>
              <dt>Cupo</dt>
              <dd>{jornada.cupo} {personas}</dd>
            </div>
          </dl>

          <h2 className='detalle__subtitulo'>Descripción</h2>
          <p className='detalle__descripcion'>{jornada.descripcion}</p>
        </div>

        <aside className='detalle__lateral'>
          <div className='detalle__cupo'>
            <p className='detalle__etiqueta'>Cupo</p>
            <p className='detalle__cupo-valor'>{jornada.cupo} {personas}</p>
            {publicada && <p className='detalle__publicada'>Publicada el {publicada}</p>}
            <p className='detalle__hito'>Hito 2: botón Inscribirme</p>
          </div>

          {puedeEditar(jornada.id) && ( // Solo quien la publicó desde este navegador ve estos botones
            <div className='detalle__acciones'>
              <Link to={`/jornadas/${jornada.id}/editar`} className='boton'>Editar</Link>
              <button type='button' className='boton boton--peligro' onClick={() => setConfirmando(true)}>
                Eliminar
              </button>
            </div>
          )}
        </aside>
      </div>

      {confirmando && (
        <ConfirmarEliminar
          titulo={jornada.titulo}
          eliminando={eliminando}
          error={errorEliminar}
          onCancelar={cancelar}
          onConfirmar={eliminar}
        />
      )}
    </article>
  );
}

export default DetalleJornadaPage;

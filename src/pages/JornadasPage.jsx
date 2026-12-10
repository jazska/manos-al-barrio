import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import JornadaCard from '../components/JornadaCard';
import { COMUNAS } from '../data/opciones';
import { formatearFecha, formatearHorario, fechaDeHoy } from '../utils/formato';
import './JornadasPage.css';

function JornadasPage({ items: todas, loading: cargando, error }) {
  const [comuna, setComuna] = useState('');

  const location = useLocation();
  const navigate = useNavigate();
  const [aviso, setAviso] = useState(location.state?.aviso ?? '');

  useEffect(() => {
    if (!aviso) return;
    navigate(location.pathname, { replace: true, state: null });
    const temporizador = setTimeout(() => setAviso(''), 4000);
    return () => clearTimeout(temporizador);
  }, [aviso, location.pathname, navigate]);

  const hoy = fechaDeHoy();
  const jornadas = todas.filter((jornada) => jornada.fecha >= hoy);
  const ordenadas = [...jornadas].sort(
    (a, b) => a.fecha.localeCompare(b.fecha) || a.horaInicio.localeCompare(b.horaInicio)
  );
  const visibles = comuna === '' ? ordenadas : ordenadas.filter((j) => j.comuna === comuna);

  const textoConteo = visibles.length === 1
    ? '1 jornada próxima'
    : `${visibles.length} jornadas próximas`;

  let contenido;

  if (cargando) {
    contenido = <p className="lista-jornadas__mensaje">Cargando jornadas…</p>;
  } else if (error) {
    contenido = (
      <p className="lista-jornadas__mensaje lista-jornadas__mensaje--error" role="alert">
        {error}
      </p>
    );
  } else if (visibles.length === 0) {
    contenido = (
      <>
        <p className="lista-jornadas__conteo">
          {comuna === '' ? '0 jornadas próximas' : `0 jornadas próximas en ${comuna}`}
        </p>
        <div className="lista-jornadas__vacio">
          <span className="lista-jornadas__vacio-circulo" aria-hidden="true"></span>
          <h2 className="lista-jornadas__vacio-titulo">
            {comuna === ''
              ? 'Todavía no hay jornadas publicadas'
              : 'Todavía no hay jornadas en esta comuna'}
          </h2>
          <p className="lista-jornadas__vacio-texto">
            {comuna === ''
              ? 'Publica la primera jornada de tu barrio.'
              : 'Prueba con una comuna vecina o publica la primera jornada de tu barrio.'}
          </p>
          <div className="lista-jornadas__vacio-botones">
            {comuna !== '' && (
              <button type="button" className="boton boton--secundario" onClick={() => setComuna('')}>
                Ver todas las comunas
              </button>
            )}
            <Link to="/jornadas/nueva" className="boton boton--primario">Publicar jornada</Link>
          </div>
        </div>
      </>
    );
  } else {
    contenido = (
      <>
        <p className="lista-jornadas__conteo">
          {comuna === '' ? (
            <>{textoConteo}<span className="lista-jornadas__conteo-extra">, ordenadas por fecha</span></>
          ) : (
            `${textoConteo} en ${comuna}`
          )}
        </p>
        <div className="lista-jornadas__grid">
          {visibles.map((jornada) => (
            <JornadaCard
              key={jornada.id}
              id={jornada.id}
              categoria={jornada.categoria}
              fecha={formatearFecha(jornada.fecha)}
              titulo={jornada.titulo}
              horario={formatearHorario(jornada.horaInicio, jornada.horaFin)}
              comuna={jornada.comuna}
              lugar={jornada.lugar}
              cupo={jornada.cupo}
            />
          ))}
        </div>
      </>
    );
  }

  return (
    <section className="container lista-jornadas">
      {aviso && <div className="toast" role="status">{aviso}</div>}
      <div className="lista-jornadas__cabecera">
        <header className="lista-jornadas__encabezado">
          <h1 className="lista-jornadas__titulo">Jornadas de voluntariado</h1>
          <p className="lista-jornadas__subtitulo">
            Encuentra jornadas cerca de ti y súmate con tu barrio.
          </p>
        </header>

        <div className="lista-jornadas__filtro">
          <label htmlFor="filtro-comuna">Filtrar por comuna</label>
          <select
            id="filtro-comuna"
            value={comuna}
            onChange={(evento) => setComuna(evento.target.value)}
          >
            <option value="">Todas las comunas</option>
            {COMUNAS.map((nombre) => (
              <option key={nombre} value={nombre}>{nombre}</option>
            ))}
          </select>
        </div>
      </div>

      {contenido}
    </section>
  );
}

export default JornadasPage;

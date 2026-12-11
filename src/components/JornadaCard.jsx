import { Link } from 'react-router-dom';
import './JornadaCard.css';

function JornadaCard({ id, categoria, fecha, titulo, horario, comuna, lugar, cupo, className = '' }) {
  const claseBadge = `jornada-card__badge jornada-card__badge--${categoria.toLowerCase()}`;
  const comunaCorta = comuna.split(' · ')[0];

  return (
    <article className={`jornada-card ${className}`}>
      <div className="jornada-card__encabezado">
        <span className={claseBadge}>{categoria}</span>
        <span className="jornada-card__fecha">{fecha}</span>
      </div>

      <h3 className="jornada-card__titulo">{titulo}</h3>

      <dl className="jornada-card__datos">
        <div className="jornada-card__fila">
          <dt>Horario</dt>
          <dd>{horario}</dd>
        </div>
        <div className="jornada-card__fila">
          <dt>Comuna</dt>
          <dd>{comuna}</dd>
        </div>
        {lugar && (
          <div className="jornada-card__fila">
            <dt>Lugar</dt>
            <dd>{lugar}</dd>
          </div>
        )}
      </dl>

      <p className="jornada-card__resumen">{horario} · {comunaCorta}</p>

      <div className="jornada-card__pie">
        <span className="jornada-card__cupo">Cupo: {cupo} personas</span>
        {id ? (
          <Link to={`/jornadas/${id}`} className="jornada-card__enlace">Ver detalle →</Link>
        ) : (
          <a href="#" className="jornada-card__enlace">Ver detalle →</a>
        )}
      </div>
    </article>
  );
}

export default JornadaCard;

import { Link } from 'react-router-dom';
import './TipoCard.css';

// Tarjeta de un tipo de jornada: círculo de color, nombre, descripción y flecha
function TipoCard({ nombre, descripcion, to = '/jornadas' }) {
  const clase = `tipo-card tipo-card--${nombre.toLowerCase()}`;

  return (
    <Link to={to} className={clase}>
      <span className="tipo-card__circulo" aria-hidden="true"></span>

      <span className="tipo-card__texto">
        <span className="tipo-card__nombre">{nombre}</span>
        <span className="tipo-card__descripcion">{descripcion}</span>
      </span>

      <span className="tipo-card__flecha" aria-hidden="true">→</span>
    </Link>
  );
}

export default TipoCard;
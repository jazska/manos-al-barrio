import { Link } from 'react-router-dom';
import './Footer.css';

// Los enlaces van en un array: si mañana se agrega uno, solo se añade aquí
const ENLACES = [
  { texto: 'Inicio', url: '/' },
  { texto: 'Jornadas', url: '/jornadas' },
  { texto: 'Publicar jornada', url: '/jornadas/nueva' },
];

function Footer() {
  const anio = new Date().getFullYear();   // el año se actualiza solo

  return (
    <footer className="footer">
      <div className="container footer__contenido">
        <div className="footer__marca">
          <Link to="/" className="footer__logo">
            <span className="footer__circulo" aria-hidden="true"></span>
            Manos al Barrio
          </Link>
          <p className="footer__texto">Proyecto académico · Medellín, {anio}</p>
        </div>

        <nav aria-label="Pie de página">
          <ul className="footer__enlaces">
            {ENLACES.map((enlace) => (
              <li key={enlace.url}>
                <Link to={enlace.url} className="footer__enlace">{enlace.texto}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
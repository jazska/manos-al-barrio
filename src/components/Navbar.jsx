import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <nav className="container navbar__contenido" aria-label="Principal">
        <Link to="/" className="navbar__logo">
          <span className="navbar__marca" aria-hidden="true"></span>
          Manos al Barrio
        </Link>

        <div className="navbar__enlaces">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'navbar__enlace navbar__enlace--activo' : 'navbar__enlace')}
          >
            Inicio
          </NavLink>
          <NavLink
            to="/jornadas"
            className={({ isActive }) => (isActive ? 'navbar__enlace navbar__enlace--activo' : 'navbar__enlace')}
          >
            Jornadas
          </NavLink>
          <Link to="/jornadas/nueva" className="navbar__boton">Publicar jornada</Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
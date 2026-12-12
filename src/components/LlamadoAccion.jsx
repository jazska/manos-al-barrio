import { Link } from 'react-router-dom';
import './LlamadoAccion.css';

function LlamadoAccion() {
  return (
    <section className="llamado-accion">
      <div className="container">
        <div className="llamado-accion__tarjeta">
          <div className="llamado-accion__texto">
            <h3 className="llamado-accion__titulo">
              ¿Haces servicio social o lideras una organización?
            </h3>
            <p className="llamado-accion__descripcion">
              Estudiantes: encuentren jornadas para sumar sus horas. Juntas de Acción Comunal,
              colectivos y colegios: publiquen su jornada y lleguen a más vecinos.
            </p>
          </div>

          <div className="llamado-accion__botones">
            <Link to="/jornadas" className="llamado-accion__boton llamado-accion__boton--claro">
              Ver jornadas
            </Link>
            <Link to="/jornadas/nueva" className="llamado-accion__boton llamado-accion__boton--borde">
              Publicar una jornada
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LlamadoAccion;
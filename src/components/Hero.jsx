import { Link } from 'react-router-dom';
import JornadaCard from './JornadaCard';
import './Hero.css';

// Las ventajas van en un array; el componente las recorre con map
const VENTAJAS = ['Sin costo', 'Por comuna', 'Cupos claros'];

// Tarjetas de ejemplo para el panel verde (son decorativas, no vienen de la API)
const TARJETAS = [
  {
    categoria: 'Ambiental',
    fecha: 'Sáb 10 oct',
    titulo: 'Limpieza de la quebrada La Iguaná',
    horario: '8:00 – 11:00',
    comuna: 'Comuna 7 · Robledo',
    cupo: 20,
  },
  {
    categoria: 'Animal',
    fecha: 'Dom 18 oct',
    titulo: 'Feria de adopción de mascotas',
    horario: '10:00 – 14:00',
    comuna: 'Comuna 11 · Laureles-Estadio',
    cupo: 12,
  },
];

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__contenido">
        {/* Columna izquierda: texto */}
        <div className="hero__texto">
          <p className="hero__eyebrow">Voluntariado en Medellín</p>

          <h1 className="hero__titulo">Ayuda en tu barrio, cuando puedas</h1>

          <p className="hero__descripcion">
            Encuentra jornadas de voluntariado cerca de ti: limpiezas, siembras,
            refuerzo escolar y más. Revisa la fecha, el lugar y el cupo antes de ir.
          </p>

          <div className="hero__botones">
            <Link to="/jornadas" className="hero__boton hero__boton--primario">
              Ver jornadas
            </Link>
            <Link to="/jornadas/nueva" className="hero__boton hero__boton--secundario">
              Publicar una jornada
            </Link>
          </div>

          <ul className="hero__ventajas">
            {VENTAJAS.map((ventaja) => (
              <li key={ventaja}>{ventaja}</li>
            ))}
          </ul>
        </div>

        {/* Columna derecha: panel verde con las dos tarjetas inclinadas */}
        <div className="hero__ilustracion" aria-hidden="true">
          {TARJETAS.map((tarjeta, i) => (
            <JornadaCard
              key={tarjeta.titulo}
              className={`hero__tarjeta hero__tarjeta--${i + 1}`}
              {...tarjeta}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
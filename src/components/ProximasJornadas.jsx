import { Link } from 'react-router-dom';
import JornadaCard from './JornadaCard';
import './ProximasJornadas.css';

const JORNADAS = [
  {
    id: 1,
    categoria: 'Ambiental',
    fecha: 'Sáb 10 oct',
    titulo: 'Limpieza de la quebrada La Iguaná',
    horario: '8:00 – 11:00',
    comuna: 'Comuna 7 · Robledo',
    cupo: 20
  },
  {
    id: 2,
    categoria: 'Animal',
    fecha: 'Dom 18 oct',
    titulo: 'Feria de adopción de mascotas',
    horario: '10:00 – 14:00',
    comuna: 'Comuna 11 · Laureles-Estadio',
    cupo: 12
  },
  {
    id: 3,
    categoria: 'Social',
    fecha: 'Sáb 24 oct',
    titulo: 'Entrega de mercados comunitarios',
    horario: '9:00 – 13:00',
    comuna: 'Comuna 1 · Popular',
    cupo: 15
  }
];

function ProximasJornadas() {
  return (
    <section className="proximas-jornadas">
      <div className="container">
        <header className="proximas-jornadas__encabezado">
          <div className="proximas-jornadas__titulos">
            <h2 className="proximas-jornadas__eyebrow">Próximas jornadas</h2>
            <h3 className="proximas-jornadas__titulo">Súmate esta semana</h3>
          </div>
          <Link to="/jornadas" className="proximas-jornadas__enlace">
            Ver todas las jornadas →
          </Link>
        </header>

        <div className="proximas-grid">
          {JORNADAS.map((jornada) => (
            <JornadaCard key={jornada.id} {...jornada} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProximasJornadas;
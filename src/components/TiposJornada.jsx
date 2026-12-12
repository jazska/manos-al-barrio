import TipoCard from './TipoCard';
import './TiposJornada.css';

// Los tipos van en un array; si mañana se agrega uno, solo se añade aquí
const TIPOS = [
  { nombre: 'Ambiental', descripcion: 'Limpiezas, siembras y reciclaje' },
  { nombre: 'Animal', descripcion: 'Adopciones y cuidado de mascotas' },
  { nombre: 'Social', descripcion: 'Apoyo a personas y familias vulnerables' },
  { nombre: 'Educativa', descripcion: 'Refuerzo escolar y lectura' },
  { nombre: 'Cultural', descripcion: 'Murales, música y eventos del barrio' },
  { nombre: 'Deportiva', descripcion: 'Torneos y recreación para niños' },
];

function TiposJornada() {
  return (
    <section className="tipos-jornada">
      <div className="container">
        <header className="tipos-jornada__encabezado">
          <h2 className="tipos-jornada__eyebrow">Tipos de jornada</h2>
          <h3 className="tipos-jornada__titulo">¿Qué te gustaría hacer?</h3>
          <p className="tipos-jornada__subtitulo">
            Elige un tipo y te mostramos las jornadas disponibles.
          </p>
        </header>

        <div className="tipos-grid">
          {TIPOS.map((tipo) => (
            <TipoCard key={tipo.nombre} nombre={tipo.nombre} descripcion={tipo.descripcion} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TiposJornada;
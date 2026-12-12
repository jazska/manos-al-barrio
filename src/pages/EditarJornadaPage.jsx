import { Link, useNavigate, useParams } from 'react-router-dom';
import JornadaForm from '../components/JornadaForm';
import './FormularioPage.css';

function EditarJornadaPage({ items, loading, error, onActualizar, puedeEditar }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const jornada = items.find((j) => j.id === id);

  async function guardar(datos) {
    await onActualizar(id, datos);
    navigate(`/jornadas/${id}`);
  }

  if (loading) {
    return <p className='formulario-pagina'>Cargando jornada…</p>;
  }

  if (!jornada) {
    return (
      <section className='formulario-pagina'>
        <p role='alert'>{error || 'No encontramos esa jornada. Puede que ya se haya eliminado.'}</p>
        <Link to='/jornadas' className='boton'>Volver a jornadas</Link>
      </section>
    );
  }

  if (!puedeEditar(jornada.id)) {
    return (
      <section className='formulario-pagina'>
        <p role='alert'>Solo quien publicó esta jornada puede editarla.</p>
        <Link to={`/jornadas/${id}`} className='boton'>Volver a la jornada</Link>
      </section>
    );
  }

  const valoresIniciales = {
    titulo: jornada.titulo,
    categoria: jornada.categoria,
    comuna: jornada.comuna,
    lugar: jornada.lugar,
    fecha: jornada.fecha.slice(0, 10),
    cupo: String(jornada.cupo),
    horaInicio: jornada.horaInicio,
    horaFin: jornada.horaFin,
    descripcion: jornada.descripcion,
  };

  return (
    <section className='formulario-pagina'>
      <Link to={`/jornadas/${id}`} className='formulario-pagina__volver'>← Volver</Link>
      <h1 className='formulario-pagina__titulo'>Editar jornada</h1>
      <p className='formulario-pagina__subtitulo'>
        Los cambios se ven de inmediato en el detalle de la jornada.
      </p>
      <p className='formulario-pagina__aviso'>Estás editando: {jornada.titulo}</p>

      <JornadaForm
        valoresIniciales={valoresIniciales}
        textoBoton='Guardar cambios'
        textoEnviando='Guardando…'
        onEnviar={guardar}
        onCancelar={() => navigate(`/jornadas/${id}`)}
      />
    </section>
  );
}

export default EditarJornadaPage;

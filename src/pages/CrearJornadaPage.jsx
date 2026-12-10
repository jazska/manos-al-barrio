import { Link, useNavigate } from 'react-router-dom';
import JornadaForm from '../components/JornadaForm';
import './FormularioPage.css';

function CrearJornadaPage({ onCrear }) {
  const navigate = useNavigate();

  async function guardar(datos) {
    const creada = await onCrear(datos);
    navigate(`/jornadas/${creada.id}`);
  }

  return (
    <section className='formulario-pagina'>
      <Link to='/jornadas' className='formulario-pagina__volver'>← Volver</Link>
      <h1 className='formulario-pagina__titulo'>Publicar jornada</h1>
      <p className='formulario-pagina__subtitulo'>
        Completa los datos de la jornada. Todos los campos son obligatorios.
      </p>

      <JornadaForm
        textoBoton='Publicar jornada'
        textoEnviando='Publicando…'
        onEnviar={guardar}
        onCancelar={() => navigate('/jornadas')}
      />
    </section>
  );
}

export default CrearJornadaPage;

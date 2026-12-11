import { Link } from 'react-router-dom';

function NoEncontradaPage() {
  return (
    <section className='container' style={{ padding: '64px 20px' }}>
      <h1>No encontramos esta página</h1>
      <p>La dirección no existe o cambió de lugar.</p>
      <Link to='/jornadas' className='boton boton--primario'>Ver jornadas</Link>
    </section>
  );
}

export default NoEncontradaPage;

import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import InicioPage from './pages/InicioPage';
import JornadasPage from './pages/JornadasPage';
import CrearJornadaPage from './pages/CrearJornadaPage';
import DetalleJornadaPage from './pages/DetalleJornadaPage';
import EditarJornadaPage from './pages/EditarJornadaPage';
import NoEncontradaPage from './pages/NoEncontradaPage';
import { useCrud } from './hooks/useCrud';
import './App.css';

const API_URL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.PROD ? '/api' : 'http://localhost:3000/api');

function App() {
  const jornadas = useCrud(`${API_URL}/jornadas`);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<InicioPage />} />
        <Route
          path='/jornadas'
          element={
            <JornadasPage items={jornadas.items} loading={jornadas.loading} error={jornadas.error} />
          }
        />
        <Route path='/jornadas/nueva' element={<CrearJornadaPage onCrear={jornadas.crear} />} />
        <Route
          path='/jornadas/:id'
          element={
            <DetalleJornadaPage
              items={jornadas.items}
              loading={jornadas.loading}
              error={jornadas.error}
              onEliminar={jornadas.eliminar}
              puedeEditar={jornadas.puedeEditar}
            />
          }
        />
        <Route
          path='/jornadas/:id/editar'
          element={
            <EditarJornadaPage
              items={jornadas.items}
              loading={jornadas.loading}
              error={jornadas.error}
              onActualizar={jornadas.actualizar}
              puedeEditar={jornadas.puedeEditar}
            />
          }
        />
        <Route path='*' element={<NoEncontradaPage />} />
      </Route>
    </Routes>
  );
}

export default App;

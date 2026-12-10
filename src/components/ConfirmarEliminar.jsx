import { useEffect } from 'react';
import './ConfirmarEliminar.css';

function ConfirmarEliminar({ titulo, eliminando, error, onCancelar, onConfirmar }) {
  useEffect(() => {
    function alPresionar(evento) {
      if (evento.key === 'Escape' && !eliminando) onCancelar();
    }
    document.addEventListener('keydown', alPresionar);
    return () => document.removeEventListener('keydown', alPresionar);
  }, [eliminando, onCancelar]);

  return (
    <div className='modal-fondo' onClick={eliminando ? undefined : onCancelar}>
      <div
        className='modal'
        role='dialog'
        aria-modal='true'
        aria-labelledby='modal-titulo'
        aria-describedby='modal-texto'
        onClick={(evento) => evento.stopPropagation()}
      >
        <h2 id='modal-titulo' className='modal__titulo'>¿Eliminar esta jornada?</h2>
        <p id='modal-texto' className='modal__texto'>
          “{titulo}” dejará de aparecer en la lista. Esta acción no se puede deshacer.
        </p>

        {error && <p className='modal__error' role='alert'>{error}</p>}

        <div className='modal__acciones'>
          <button type='button' className='boton' onClick={onCancelar} disabled={eliminando} autoFocus>
            Cancelar
          </button>
          <button type='button' className='boton boton--peligro-solido' onClick={onConfirmar} disabled={eliminando}>
            {eliminando ? 'Eliminando…' : 'Sí, eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmarEliminar;

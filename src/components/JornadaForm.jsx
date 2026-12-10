import { useState } from 'react';
import { CATEGORIAS, COMUNAS, HORAS_INICIO, HORAS_FIN } from '../data/opciones';
import { fechaDeHoy, fechaMasDias } from '../utils/formato';
import { validarJornada } from '../utils/validarJornada';
import './JornadaForm.css';

const VALORES_VACIOS = {
  titulo: '',
  categoria: '',
  comuna: '',
  lugar: '',
  fecha: '',
  cupo: '',
  horaInicio: '',
  horaFin: '',
  descripcion: '',
};

function Campo({ id, etiqueta, error, ayuda, children }) {
  return (
    <div className='campo'>
      <label htmlFor={id}>
        {etiqueta} <span className='campo__obligatorio' aria-hidden='true'>*</span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className='campo__error'>{error}</p>
      ) : (
        <p id={`${id}-ayuda`} className='campo__ayuda'>{ayuda}</p>
      )}
    </div>
  );
}

function JornadaForm({
  valoresIniciales = VALORES_VACIOS,
  textoBoton,
  textoEnviando,
  onEnviar,
  onCancelar,
}) {
  const [titulo, setTitulo] = useState(valoresIniciales.titulo);
  const [categoria, setCategoria] = useState(valoresIniciales.categoria);
  const [comuna, setComuna] = useState(valoresIniciales.comuna);
  const [lugar, setLugar] = useState(valoresIniciales.lugar);
  const [fecha, setFecha] = useState(valoresIniciales.fecha);
  const [cupo, setCupo] = useState(valoresIniciales.cupo);
  const [horaInicio, setHoraInicio] = useState(valoresIniciales.horaInicio);
  const [horaFin, setHoraFin] = useState(valoresIniciales.horaFin);
  const [descripcion, setDescripcion] = useState(valoresIniciales.descripcion);

  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [enviando, setEnviando] = useState(false);

  function alCambiar(campo, guardar) {
    return (evento) => {
      guardar(evento.target.value);
      setErrores((anteriores) => ({ ...anteriores, [campo]: '' }));
    };
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErrorGeneral('');

    const valores = { titulo, categoria, comuna, lugar, fecha, cupo, horaInicio, horaFin, descripcion };
    const erroresLocales = validarJornada(valores);
    setErrores(erroresLocales);
    if (Object.keys(erroresLocales).length > 0) return;

    setEnviando(true);
    try {
      await onEnviar({
        ...valores,
        titulo: titulo.trim(),
        lugar: lugar.trim(),
        descripcion: descripcion.trim(),
        cupo: Number(cupo),
      });
    } catch (err) {
      if (err.errores && Object.keys(err.errores).length > 0) {
        setErrores(err.errores);
      } else {
        setErrorGeneral(err.message);
      }
      setEnviando(false);
    }
  }

  function atributos(campo) {
    return {
      id: campo,
      name: campo,
      className: errores[campo] ? 'campo__control campo__control--error' : 'campo__control',
      'aria-invalid': Boolean(errores[campo]),
      'aria-describedby': `${campo}-${errores[campo] ? 'error' : 'ayuda'}`,
    };
  }

  const cantidadErrores = Object.keys(errores).filter((campo) => errores[campo]).length;

  return (
    <form className='jornada-form' onSubmit={enviar} noValidate>
      {cantidadErrores > 0 && (
        <div className='jornada-form__banner jornada-form__banner--error' role='alert'>
          <strong>
            {cantidadErrores === 1
              ? 'Revisa el campo marcado'
              : `Revisa los ${cantidadErrores} campos marcados`}
          </strong>
          La jornada no se guardó. Corrige los datos y vuelve a intentarlo.
        </div>
      )}
      {errorGeneral && (
        <div className='jornada-form__banner jornada-form__banner--error' role='alert'>
          <strong>No pudimos guardar la jornada</strong>
          {errorGeneral}
        </div>
      )}

      <div className='jornada-form__tarjeta'>
        <Campo id='titulo' etiqueta='Título' error={errores.titulo} ayuda='Entre 5 y 80 caracteres'>
          <input
            type='text'
            placeholder='Ej. Limpieza de la quebrada La Iguaná'
            value={titulo}
            onChange={alCambiar('titulo', setTitulo)}
            {...atributos('titulo')}
          />
        </Campo>

        <div className='jornada-form__fila jornada-form__fila--apilar'>
          <Campo
            id='categoria'
            etiqueta='Tipo'
            error={errores.categoria}
            ayuda='Ambiental, animal, social, educativa, cultural o deportiva'
          >
            <select value={categoria} onChange={alCambiar('categoria', setCategoria)} {...atributos('categoria')}>
              <option value=''>Selecciona un tipo</option>
              {CATEGORIAS.map((opcion) => (
                <option key={opcion} value={opcion}>{opcion}</option>
              ))}
            </select>
          </Campo>

          <Campo id='comuna' etiqueta='Comuna' error={errores.comuna} ayuda='16 comunas y 5 corregimientos'>
            <select value={comuna} onChange={alCambiar('comuna', setComuna)} {...atributos('comuna')}>
              <option value=''>Selecciona una comuna</option>
              {COMUNAS.map((opcion) => (
                <option key={opcion} value={opcion}>{opcion}</option>
              ))}
            </select>
          </Campo>
        </div>

        <Campo id='lugar' etiqueta='Lugar de encuentro' error={errores.lugar} ayuda='Dónde se reúnen las personas'>
          <input
            type='text'
            placeholder='Ej. Entrada del parque, frente a la cancha'
            value={lugar}
            onChange={alCambiar('lugar', setLugar)}
            {...atributos('lugar')}
          />
        </Campo>

        <div className='jornada-form__fila'>
          <Campo id='fecha' etiqueta='Fecha' error={errores.fecha} ayuda='Debe ser una fecha futura'>
            <input
              type='date'
              min={fechaDeHoy()}
              max={fechaMasDias(60)}
              value={fecha}
              onChange={alCambiar('fecha', setFecha)}
              {...atributos('fecha')}
            />
          </Campo>

          <Campo id='cupo' etiqueta='Cupo' error={errores.cupo} ayuda='Entre 1 y 200 personas'>
            <input
              type='number'
              min='1'
              max='200'
              step='1'
              placeholder='Ej. 20'
              value={cupo}
              onChange={alCambiar('cupo', setCupo)}
              {...atributos('cupo')}
            />
          </Campo>
        </div>

        <div className='jornada-form__fila'>
          <Campo id='horaInicio' etiqueta='Hora de inicio' error={errores.horaInicio} ayuda='Entre 6:00 y 21:00'>
            <select value={horaInicio} onChange={alCambiar('horaInicio', setHoraInicio)} {...atributos('horaInicio')}>
              <option value=''>Selecciona</option>
              {HORAS_INICIO.map((hora) => (
                <option key={hora.valor} value={hora.valor}>{hora.texto}</option>
              ))}
            </select>
          </Campo>

          <Campo id='horaFin' etiqueta='Hora de fin' error={errores.horaFin} ayuda='Máximo 22:00'>
            <select value={horaFin} onChange={alCambiar('horaFin', setHoraFin)} {...atributos('horaFin')}>
              <option value=''>Selecciona</option>
              {HORAS_FIN.map((hora) => (
                <option key={hora.valor} value={hora.valor}>{hora.texto}</option>
              ))}
            </select>
          </Campo>
        </div>

        <Campo
          id='descripcion'
          etiqueta='Descripción'
          error={errores.descripcion}
          ayuda={`${descripcion.length} / 500 caracteres`}
        >
          <textarea
            rows={5}
            maxLength={500}
            placeholder='Qué se hará, qué deben llevar y recomendaciones.'
            value={descripcion}
            onChange={alCambiar('descripcion', setDescripcion)}
            {...atributos('descripcion')}
          />
        </Campo>
      </div>

      <div className='jornada-form__acciones'>
        <button type='button' className='boton boton--texto' onClick={onCancelar}>
          Cancelar
        </button>
        <button type='submit' className='boton boton--primario boton--grande' disabled={enviando}>
          {enviando ? textoEnviando : textoBoton}
        </button>
      </div>
    </form>
  );
}

export default JornadaForm;

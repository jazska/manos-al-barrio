// Reglas del formulario publicar jornada
import {CATEGORIAS} from '../constantes.js'

const FORMATO_FECHA = /^(\d{4})-(\d{2})-(\d{2})$/
const FORMATO_HORA = /^(\d{2}):(\d{2})$/
const MS_POR_DIA = 24 * 60 * 60 * 1000

export function fechaDeHoyEnColombia() { // Devuelve la fecha de hoy en Colombia con formato YYYY-MM-DD
    return new Intl.DateTimeFormat( 'en-CA' , {timeZone: 'America/Bogota'}).format(new Date())

}

function esFechaReal(texto){ // Valida que un texto tenga formato YYYY-MM-DD y que sea una fecha real
    const partes = FORMATO_FECHA.exec(texto)
    if (!partes) return false
    const [anio , mes, dia] = partes.slice(1).map(Number)
    const fecha = new Date(Date.UTC(anio, mes -1 , dia))
    return (
        fecha.getUTCFullYear() === anio && fecha.getUTCMonth() === mes -1 && fecha.getUTCDate() === dia

    )
}

function fechaEnMilisegundos(texto){ // Convierte un texto con formato YYYY-MM-DD a milisegundos
    const [anio , mes, dia] = texto.split('-').map(Number)
    return Date.UTC(anio, mes - 1 , dia)
}

function aMinutos(texto) { // Convierte un texto con formato HH:MM a minutos
    const partes = FORMATO_HORA.exec(texto)
    if (!partes) return null
    const horas = Number(partes[1])
    const minutos = Number(partes[2])
    if (horas > 23 || minutos > 59 ) return null
    return horas * 60 + minutos
}
export function validarJornada( body, hoy = fechaDeHoyEnColombia()){
    const errores = {} // Objeto que almacenará los errores de validación
    const origen = body && typeof body === 'object' && !Array.isArray(body) ? body : {} // Si body no es un objeto, lo convertimos en un objeto vacío
    const texto = (campo) => (typeof origen[campo] === 'string' ? origen[campo].trim() : '') // Función que devuelve el valor de un campo como texto, o una cadena vacía si no existe o no es un string

const datos = { // Objeto que almacenará los datos validados
    categoria: texto('categoria'),
    titulo: texto('titulo'),
    descripcion: texto('descripcion'),
    comuna: texto('comuna'),
    lugar: texto('lugar'),
    fecha: texto('fecha'),
    horaInicio: texto('horaInicio'),
    horaFin: texto('horaFin'),
    cupo: origen.cupo,
    
}

if (!datos.titulo) errores.titulo = 'El titulo es obligatorio'
else if (datos.titulo.length < 5) errores.titulo = 'El titulo debe tener al menos 5 caracteres'
else if(datos.titulo.length > 80) errores.titulo = 'El titulo puede tener maximo 80 caracteres'

if (!CATEGORIAS.includes(datos.categoria)) errores.categoria = 'Elige una categoria valida'
if (!datos.comuna) errores.comuna = 'Elige una comuna'
else if (datos.comuna.length > 60) errores.comuna = 'La comuna no es valida'

if (!datos.lugar.length > 120) errores.lugar = 'El lugar de encuentro es obligatorio'
else if (datos.lugar.length > 120) errores.lugar = 'El lugar puede tener maximo 120 caracteres'

if (!datos.descripcion) errores.descripcion = 'La descripcion es obligaroria'
else if(datos.descripcion.length > 500) {
    errores.descripcion = 'La descripcion puede tener maximo 500 caracteres'
}

if (!esFechaReal(datos.fecha)) errores.fecha = 'Elige una fecha valida'
else if(datos.fecha < hoy) errores.fecha = 'La fecha debe ser hoy o una fecha posterior'
else if (fechaEnMilisegundos(datos.fecha) > fechaEnMilisegundos(hoy) + 60 * MS_POR_DIA) {
    errores.fecha = 'La Fecha no puede pasar de 60 dias desde hoy'
}
const inicio = aMinutos(datos.horaInicio)
const fin = aMinutos(datos.horaFin)

if(inicio ===null) errores.horaInicio = 'Elige una hora de inicio Válida'
else if ( inicio < 6 * 60 || inicio > 21 * 60) {
    errores.horaInicio = 'La hora de inicio debe estar entre 6:00 y 21:00'
}

if (fin ===null) errores.horaFin = 'Elige una hora de fin válida'
else if (fin < 7 * 60 || fin > 22 * 60) {
    errores.horaFin = 'La hora de fin debe estar entre 7:00 y 22:00'
} else if(inicio !==null && fin <= inicio) {
    errores.horaFin = 'La hora de fin debe ser mayor que la de inicio'
}
if (typeof datos.cupo !== 'number' || !Number.isInteger(datos.cupo) ) {
    errores.cupo = 'El cupo debe ser un número entero'
} else if (datos.cupo < 1 || datos.cupo > 200) {
    errores.cupo = 'El cupo debe estar entre 1 y 200'
}
return {valido: Object.keys(errores).length === 0, errores, datos} // Devuelve un objeto con la propiedad valido (true si no hay errores), errores (objeto con los errores) y datos (objeto con los datos validados)
}
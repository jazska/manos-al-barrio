import * as service from '../services/jornadas.service.js'
import {validarJornada} from '../validators/jornada.validator.js'
import {tokenCoincide, esAdmin} from '../utils/tokens.js'

const NO_ENCONTRADA = {error: 'Jornada no encontrada'} // Objeto que se devuelve cuando no se encuentra una jornada

export async function listar (req,res){ // Lista todas las jornadas, o las filtra por comuna y categoria si se pasan como query params
    res.json(await service.listar(req.query)) // Devuelve un array de jornadas filtradas por comuna y categoria, si se pasan como query params
}
function datosInvalidos(res, errores){ // Función que devuelve un error 400 con los errores de validación
    return res.status(400).json({error: 'Datos invalidos',errores}) // Devuelve un error 400 con los errores de validación
}
export async function crear(req, res){ // Crea una nueva jornada
    const {valido, errores, datos} = validarJornada(req.body)
    if (!valido) return datosInvalidos(res, errores) // Si los datos no son validos, devolvemos un error 400 con los errores de validación
    const {jornada, tokenEdicion} = await service.crear(datos)
    res.status(201).json({...jornada.toJSON(), tokenEdicion}) // Devolvemos el token una sola vez para que el navegador lo guarde // Si los datos son validos, creamos la jornada y devolvemos un 201 con los datos de la jornada creada
}
export async function obtener(req,res){// Obtiene una jornada por su ID
    const jornada = await service.buscarPorId(req.params.id) // Buscamos la jornada por su ID
    if (!jornada) return res.status(404).json(NO_ENCONTRADA) // Si no se encuentra la jornada, devolvemos un 404 con el mensaje de error
    res.json(jornada) // Si se encuentra la jornada, devolvemos un 200 con los datos de la jornada
}

// Solo quien creó la jornada (con su token) o el administrador pueden editarla o borrarla
async function autorizarEdicion(req, res) {
    const huellaGuardada = await service.huellaDeEdicion(req.params.id)
    if (huellaGuardada === undefined) {
        res.status(404).json(NO_ENCONTRADA)
        return false
    }
    if (esAdmin(req) || tokenCoincide(req.get('x-token-edicion'), huellaGuardada)) return true
    res.status(403).json({error: 'No tienes permiso para modificar esta jornada'})
    return false
}

export async function actualizar(req,res){ // Actualiza una jornada existente
    if (!(await autorizarEdicion(req, res))) return
    const {valido,errores,datos} = validarJornada(req.body)
    if(!valido) return datosInvalidos(res, errores)
        const jornada = await service.actualizar(req.params.id, datos)
    if(!jornada) return res.status(404).json(NO_ENCONTRADA)
        res.json(jornada)
}

export async function eliminar(req,res){ // Elimina una jornada existente
    if (!(await autorizarEdicion(req, res))) return
    const jornada = await service.eliminar(req.params.id) // Buscamos la jornada por su ID y la eliminamos
    if(!jornada) return  res.status(404).json(NO_ENCONTRADA) // Si no se encuentra la jornada, devolvemos un 404 con el mensaje de error
    res.json(jornada)
}
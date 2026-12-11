//servicio que habla con la BD
import {Jornada} from '../models/jornada.model.js'

const ID_VALIDO = /^[0-9a-f]{24}$/i // Expresión regular para validar un ID de MongoDB ya que Los ids de MongoDB son 24 caracteres hexadecimales



export function listar ({ comuna, categoria} = {}) {
    const filtro ={}
    if (typeof comuna === 'string' && comuna) filtro.comuna = comuna // Si comuna es un string y no está vacío, agregamos al filtro
    if (typeof categoria === 'string' && categoria ) filtro.categoria = categoria // Si categoria es un string y no está vacío, agregamos al filtro

    return Jornada.find(filtro).sort({fecha: 1, horaInicio: 1}) // Buscamos documentos en la colección Jornada que cumplan con el filtro y los ordenamos por fecha y hora de inicio
    

}
export async function buscarPorId(id) {
    if (!ID_VALIDO.test(id)) return null // Si el ID no es válido, devuelve null
    return Jornada.findById(id) // Busca un documento por su ID
}

export function crear(datos){
    return Jornada.create(datos) // Crea un nuevo documento en la BD
}

export async function actualizar(id, datos){
    if(!ID_VALIDO.test(id)) return null // Si el ID no es válido, devuelve null
    return Jornada.findByIdAndUpdate(id, datos, {new: true, runValidators: true}) // Actualiza un documento en BD por su ID y devuelve el documento actualizado
}

export async function eliminar(id) {
    if(!ID_VALIDO.test(id)) return null // Si el ID no es válido, devuelve null
    return Jornada.findByIdAndDelete(id) // Elimina un documento en BD por su ID y devuelve el documento eliminado  
}
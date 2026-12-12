import mongoose from 'mongoose' 
import {CATEGORIAS} from '../constantes.js'

const jornadaSchema = new mongoose.Schema(
    {
        categoria: {type: String, required: true, enum:CATEGORIAS},
        titulo: {type:String, required: true, trim: true, minlength: 5, maxlength: 80},
        descripcion: {type: String, required: true, trim: true, maxlength: 500},
        comuna: {type: String, required:true, trim: true, maxlength: 60},
        lugar: {type:String, required: true, trim: true, maxlength:120},
        fecha: {type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/},
        horaInicio:{type:String,required:true,match: /^\d{2}:\d{2}$/},
        horaFin: { type: String, required:true,match: /^\d{2}:\d{2}$/ },
        cupo: {type:Number, required:true, min:1, max:200, validate:Number.isInteger},
        tokenEdicionHash: {type: String, select: false}, // Huella del token de edición; nunca sale en las respuestas
    },
    {
        timestamps: true,
        toJSON: {
            transform(doc,ret) { // Transformar el objeto antes de convertirlo a JSON
                ret.id = ret._id.toString()
                delete ret._id // Eliminar el campo _id del objeto JSON
                delete ret.__v // Eliminar el campo __v del objeto JSON
                delete ret.tokenEdicionHash // Nunca devolver la huella del token
                return ret // Retornar el objeto modificado

            },
        },

    }
    
)

export const Jornada = mongoose.model('Jornada' , jornadaSchema) // Creamos el modelo de Mongoose a partir del esquema y lo exportamos 
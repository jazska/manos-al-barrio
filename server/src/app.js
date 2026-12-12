import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import jornadasRouter from './routes/jornadas.routes.js'
import {logger} from './middlewares/logger.js'
import {conectarDB} from './db.js'
import {cabecerasSeguridad} from './middlewares/seguridad.js'
import {limitarEscrituras} from './middlewares/limitador.js'

const app = express() // Creamos una instancia de la aplicación Express
app.disable('x-powered-by') // No anunciamos que el servidor usa Express
app.use(cabecerasSeguridad) // Cabeceras de seguridad en todas las respuestas

const origenesPermitidos = (process.env.CORS_ORIGIN || 'http://localhost:5173' ) 
.split(',')  
.map((origen) => origen.trim()) // Obtenemos los orígenes permitidos desde la variable de entorno CORS_ORIGIN, o usamos un valor por defecto

app.use(cors({
    origin: origenesPermitidos,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'X-Token-Edicion', 'Authorization'],
    maxAge: 600,
}))



app.use(express.json({limit: '10kb'})) // Parseamos JSON con un tamaño máximo; una jornada ocupa menos de 2 KB
app.use(logger) // Middleware que registra en consola cada petición HTTP que llega al servidor

app.use(limitarEscrituras) // Máximo de escrituras por IP

app.use(async (req, res, next) => { // Aseguramos la conexión a Mongo antes de atender cualquier ruta
    try {
        await conectarDB()
        next()
    } catch (error) {
        next(error)
    }
})

app.get('/api/salud',(req,res) => { // Ruta de prueba para verificar que el servidor funciona
    const conectada = mongoose.connection.readyState === 1 // 1 significa "conectado"
    res.json({ok:true,baseDeDatos:conectada ? 'conectada' : 'desconectada'})
})
app.use('/api/jornadas', jornadasRouter) // Middleware para manejar las rutas de jornadas

app.use((req, res) => { // Middleware para manejar rutas no encontradas
    res.status(404).json({error: 'Ruta no encontrada'}) // Middleware para manejar rutas no encontradas
})

// eslint-disable-next-line no-unused-vars -- Express exige los 4 parámetros para reconocer un manejador de errores
app.use((err,req,res,next) => { // Middleware para manejar errores
    if (err.type === 'entity.too.large') {
        return res.status(413).json({error: 'El cuerpo de la peticion es demasiado grande'})
    }
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({error: 'el cuerpo de la peticion no es un JSON valido'}) // Middleware para manejar errores de parseo de JSON

    }

    if (err.name === 'ValidationError') {
        const errores = Object.fromEntries( // Convertimos los errores de validación de Mongoose en un objeto con el formato {campo: mensaje}
           Object.entries(err.errors).map(([campo, detalle]) => [campo, detalle.message])  

        )
        return res.status(400).json({error: 'Datos invalidos', errores}) // Devolvemos un error 400 con los errores de validación

    }
    if (err.name === 'CastError') {
        return res.status(400).json({error: 'Datos invalidos'})
    }
    console.error(err.name, err.message) // Sin volcar el objeto completo, que puede traer datos de conexión
    res.status(500).json({error: 'Error interno'}) // Devolvemos un error 500 para cualquier otro error
})

export default app
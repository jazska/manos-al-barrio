import mongoose from 'mongoose'

let conexion = null // Guardamos la promesa para no reconectar en cada petición

export function conectarDB() {
    if (mongoose.connection.readyState === 1) return Promise.resolve()

    if (!conexion) {
        const uri = process.env.MONGODB_URI
        if (!uri) {
            return Promise.reject(new Error('Falta MONGODB_URI en las variables de entorno'))
        }
        conexion = mongoose
            .connect(uri, { serverSelectionTimeoutMS: 5000 })
            .then(() => {
                console.log(`Conectado a la base de datos "${mongoose.connection.name}"`)
            })
            .catch((error) => {
                conexion = null // Si falla, permitimos reintentar en la siguiente petición
                throw error
            })
    }
    return conexion
}
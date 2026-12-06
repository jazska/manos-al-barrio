import mongoose from 'mongoose'

export async function conectarDB() {
    const uri = process.env.MONGODB_URI
    if (!uri) {
        throw new Error('Falta MONGODB_URI en el archivo .env')
    }
    await mongoose.connect(uri)

    const nombre = mongoose.connection.name
    const total = await
    mongoose.connection.db.collection('jornadas').countDocuments()
    console.log(`Conectado a la base de datos "${nombre}" con ${total} jornadas`)


}
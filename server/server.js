import 'dotenv/config' // Cargamos las variables de entorno desde el archivo .env
import app from './src/app.js'
import {conectarDB} from './src/db.js'
const PORT = process.env.PORT || 3000

try {
    await conectarDB()
    app.listen(PORT,()=>{
        console.log(`Servidor escuchando en el puerto ${PORT}`)
    })
} catch (error) {
    console.error('No se pudo iniciar el servidor: ' , error.message)
    process.exit(1) // Salimos del proceso con un código de error
}
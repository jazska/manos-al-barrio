export function logger(req,res,next){ // Middleware que registra en consola cada petición HTTP que llega al servidor
    const inicio =Date.now()

    res.on('finish',() => {
        const ms =Date.now() - inicio
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} - ${ms}ms`)
    })

next() // Llamamos a next() para que la petición continúe su camino hacia el siguiente middleware o ruta
}
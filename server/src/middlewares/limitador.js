// Limitador sencillo por IP para las escrituras (POST, PUT, DELETE).
// En Vercel cada instancia tiene su propia memoria, así que esto frena abusos
// desde una misma IP, pero no reemplaza una regla del firewall de Vercel.

const VENTANA_MS = Number(process.env.LIMITE_VENTANA_MS) || 15 * 60 * 1000
const MAXIMO = Number(process.env.LIMITE_ESCRITURAS) || 20
const visitas = new Map()

export function ipDelCliente(req) {
    // Vercel pone la IP real del cliente en x-real-ip / x-vercel-forwarded-for y no deja que el cliente la falsifique.
    const ip = req.get('x-real-ip') || req.get('x-vercel-forwarded-for') || req.socket?.remoteAddress || 'desconocida'
    return ip.split(',')[0].trim()
}

export function limitarEscrituras(req, res, next) {
    if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') return next()

    const ahora = Date.now()
    const ip = ipDelCliente(req)
    const registro = visitas.get(ip)

    if (!registro || ahora - registro.inicio > VENTANA_MS) {
        visitas.set(ip, { inicio: ahora, cuenta: 1 })
    } else {
        registro.cuenta += 1
        if (registro.cuenta > MAXIMO) {
            const segundos = Math.ceil((registro.inicio + VENTANA_MS - ahora) / 1000)
            res.set('Retry-After', String(segundos))
            return res.status(429).json({ error: 'Demasiadas solicitudes. Intenta de nuevo más tarde.' })
        }
    }

    if (visitas.size > 5000) { // Evita que el mapa crezca sin fin
        for (const [clave, valor] of visitas) {
            if (ahora - valor.inicio > VENTANA_MS) visitas.delete(clave)
        }
    }
    next()
}

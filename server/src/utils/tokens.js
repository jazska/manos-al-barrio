import crypto from 'node:crypto'

// Cada jornada nueva recibe un token de edición aleatorio. En la base solo
// guardamos su huella (SHA-256); el token completo se devuelve una sola vez
// a quien la creó, y el navegador lo guarda para poder editar o borrar.

export function generarTokenEdicion() {
    return crypto.randomBytes(24).toString('base64url') // 192 bits, imposible de adivinar
}

export function huella(token) {
    return crypto.createHash('sha256').update(String(token)).digest('hex')
}

function igualesSeguro(a, b) { // Compara sin filtrar por tiempo cuántos caracteres coinciden
    const bufA = Buffer.from(String(a))
    const bufB = Buffer.from(String(b))
    if (bufA.length !== bufB.length) return false
    return crypto.timingSafeEqual(bufA, bufB)
}

export function tokenCoincide(token, huellaGuardada) {
    if (!token || !huellaGuardada) return false
    return igualesSeguro(huella(token), huellaGuardada)
}

export function esAdmin(req) { // Authorization: Bearer <ADMIN_API_KEY>, solo para ti (curl, Postman)
    const clave = process.env.ADMIN_API_KEY
    if (!clave || clave.length < 32) return false // Sin clave larga configurada, nadie es admin
    const cabecera = req.get('authorization') || ''
    const [tipo, valor] = cabecera.split(' ')
    if (tipo !== 'Bearer' || !valor) return false
    return igualesSeguro(valor, clave)
}

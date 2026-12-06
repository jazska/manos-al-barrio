import {Router} from 'express'
import * as ctrl from '../controllers/jornadas.controller.js'

const router = Router() // Creamos un router de Express para manejar las rutas de jornadas

router.get('/', ctrl.listar) // GET /api/jornadas
router.get('/:id' , ctrl.obtener) // GET /api/jornadas/:id
router.post('/', ctrl.crear) // POST /api/jornadas
router.put('/:id' , ctrl.actualizar) // PUT /api/jornadas/:id
router.delete('/:id' , ctrl.eliminar) // DELETE /api/jornadas/:id 
export default router
import { Router } from "express"
import { getAlimentosController, getAlimentosByIdController } from "../controllers/alimentosController"
import { validarId } from "../middleware/validarId"

const router = Router()

router.get("/", getAlimentosController)
router.get("/:id", getAlimentosByIdController)
router.get("/:id", validarId, getAlimentosByIdController)

export default router
import { Request, Response } from "express"
import { getAlimentoById, getAlimentos } from "../services/alimentosService"

export function getAlimentosController(req: Request, res: Response) {
  const query = req.query.q as string | undefined
  const resultado = getAlimentos(query)
  res.status(200).json({ data: resultado })
}

export function getAlimentosByIdController(req: Request, res: Response) {
  const id = req.params.id as string
  const resultado = getAlimentoById(id)
  if (!resultado) {
    return res.status(404).json({ error: "Alimento no encontrado", codigo: 404 })
  }
  res.status(200).json({ data: resultado })
}
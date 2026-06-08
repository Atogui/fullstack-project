import { Request, Response, NextFunction } from "express"

export function validarId(req: Request, res: Response, next: NextFunction) {
  const id = req.params.id as string

  if (!id || id.trim() === "") {
    return res.status(400).json({ error: "El id no es válido", codigo: 400 })
  }

  next()
}
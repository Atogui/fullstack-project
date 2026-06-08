import express from "express"
import cors from "cors"
import alimentosRoutes from "./routes/alimentosRoutes"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/v1/alimentos", alimentosRoutes)

// Solo arranca el servidor en local, no en Vercel
if (!process.env.VERCEL) {
  const PORT = 3000
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`)
  })
}

export default app
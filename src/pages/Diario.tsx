import { useNutri } from "../context/NutriContext"
import { format } from "date-fns"
import SeccionComida from "../components/SeccionComida"
import { useCallback } from "react"



function Diario() {

    const {diario, guardarDiario } = useNutri()
    const hoy = format(new Date(), "yyyy-MM-dd")

    const entradasHoy = diario.filter(entrada => entrada.fecha === hoy)

    const eliminar = useCallback((id: string) => {
        guardarDiario(diario.filter(e => e.id !== id))
    }, [diario, guardarDiario])

    return(
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6">Diario de hoy</h1>
            <SeccionComida
                titulo="Desayuno"
                entradas={entradasHoy.filter(e => e.tipoComida === "desayuno")}
                onEliminar={eliminar}
            />
            <SeccionComida
                titulo="Comida"
                entradas={entradasHoy.filter(e => e.tipoComida === "comida")}
                onEliminar={eliminar}
            />
            <SeccionComida
                titulo="Cena"
                entradas={entradasHoy.filter(e => e.tipoComida === "cena")}
                onEliminar={eliminar}
            />
            <SeccionComida
                titulo="Snack"
                entradas={entradasHoy.filter(e => e.tipoComida === "snack")}
                onEliminar={eliminar}
            />
        </div>
    )
}

export default Diario
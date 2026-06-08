import MacroProgressBar from "../components/MacroProgressBar"
import { useNutri } from "../context/NutriContext"
import { format } from "date-fns"
import { useMemo } from "react"

function Dashboard() {

    const {diario, objetivos} = useNutri()
    const hoy = format(new Date(), "yyyy-MM-dd")

    const entradasHoy = diario.filter(entrada => entrada.fecha === hoy)

    const totales = useMemo(() => {
        return entradasHoy.reduce((acc, entrada) => ({
            kcal: acc.kcal + entrada.kcal,
            proteinas: acc.proteinas + entrada.proteinas,
            carbos: acc.carbos + entrada.carbos,
            grasas: acc.grasas + entrada.grasas,
        }), { kcal: 0, proteinas: 0, carbos: 0, grasas: 0 })
        }, [entradasHoy])

    



    return(
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6">Resumen de hoy</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <p className="text-xs text-gray-500 mb-1">Calorías</p>
                    <p className="text-2xl font-semibold text-gray-800">{Math.round(totales.kcal)}</p>
                    <p className="text-xs text-gray-500">de {objetivos.kcalDiarias} kcal</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <p className="text-xs text-gray-500 mb-1">Proteína</p>
                    <p className="text-2xl font-semibold text-gray-800">{Math.round(totales.proteinas)}</p>
                    <p className="text-xs text-gray-500">de {objetivos.proteinas} g</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <p className="text-xs text-gray-500 mb-1">Carbohidratos</p>
                    <p className="text-2xl font-semibold text-gray-800">{Math.round(totales.carbos)}</p>
                    <p className="text-xs text-gray-500">de {objetivos.carbos} g</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <p className="text-xs text-gray-500 mb-1">Grasas</p>
                    <p className="text-2xl font-semibold text-gray-800">{Math.round(totales.grasas)}</p>
                    <p className="text-xs text-gray-500">de {objetivos.grasas} g</p>
                </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                <h2 className="text-sm font-medium text-gray-700 mb-4">Progreso de macros</h2>
                <MacroProgressBar nombre="Objetivo calorias" actual={totales.kcal} objetivo={objetivos.kcalDiarias} color="#1D9E75"></MacroProgressBar>
                <MacroProgressBar nombre="Objetivo proteína" actual={totales.proteinas} objetivo={objetivos.proteinas} color="#1D9E75"></MacroProgressBar>
                <MacroProgressBar nombre="Objetivo carbohidratos" actual={totales.carbos} objetivo={objetivos.carbos} color="#1D9E75"></MacroProgressBar>
                <MacroProgressBar nombre="Objetivo grasa" actual={totales.grasas} objetivo={objetivos.grasas} color="#1D9E75"></MacroProgressBar>
            </div>
        </div>
    )
}

export default Dashboard
import { useState } from "react"
import { useNutri } from "../context/NutriContext"

function Objetivos() {

    const {objetivos, guardarObjetivos} = useNutri()
    const [objetivosLocal, setObjetivos] = useState(objetivos)
    const [error, setError] = useState<string | null>(null)

    return(
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6">Mis objetivos</h1>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Calorías diarias</label>
                    <input
                        type="number"
                        value={objetivosLocal.kcalDiarias}
                        onChange={(e) => setObjetivos({ ...objetivosLocal, kcalDiarias: Number(e.target.value) })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Proteína</label>
                    <input
                        type="number"
                        value={objetivosLocal.proteinas}
                        onChange={(e) => setObjetivos({ ...objetivosLocal, proteinas: Number(e.target.value) })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Carbohidratos</label>
                    <input
                        type="number"
                        value={objetivosLocal.carbos}
                        onChange={(e) => setObjetivos({ ...objetivosLocal, carbos: Number(e.target.value) })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Grasas</label>
                    <input
                        type="number"
                        value={objetivosLocal.grasas}
                        onChange={(e) => setObjetivos({ ...objetivosLocal, grasas: Number(e.target.value) })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Peso objetivo</label>
                    <input
                        type="number"
                        value={objetivosLocal.pesoMeta}
                        onChange={(e) => setObjetivos({ ...objetivosLocal, pesoMeta: Number(e.target.value) })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button
                    type="button"
                    onClick={() => {
                        if (Object.values(objetivosLocal).some(valor => valor <= 0)) {
                        setError("Los valores no pueden ser inferiores a 0")
                        return
                        }
                        guardarObjetivos(objetivosLocal)
                        setError(null)
                    }}
                    className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800"
                >Guardar</button>
            </div>
        </div>
    )
}

export default Objetivos
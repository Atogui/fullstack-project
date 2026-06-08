import type { EstadoRed, Alimento, Receta } from "../types"
import { useState,useEffect, useCallback } from "react"
import { buscarAlimentos } from "../api/client"
import AlimentoCard from "../components/AlimentoCard"
import FormularioCantidad from "../components/FormularioCantidad"
import useLocalStorage from "../hooks/useLocalStorage"

function Recetas() {

    const [nombre, setNombre] = useState("Nueva receta")
    const [ingredientes, setIngredientes] = useState<Alimento[]>([])
    

    const [busqueda, setBusqueda] = useState("")
    const [estado, setEstado] = useState<EstadoRed<Alimento[]>>({loading: false, data: null, error: null})
    const [alimentoSelec, setAlimentoSelec] = useState<Alimento | null>(null)

    const [recetas, guardarRecetas] = useLocalStorage<Receta[]>("recetas", [])

    useEffect(() => {
        async function buscar() {

            if (busqueda.trim() === "") {
                setEstado({ loading: false, data: null, error: null })
                return
            }

            setEstado({...estado, loading: true})
            try{
                const datos = await buscarAlimentos(busqueda)
                setEstado({loading: false, data: datos, error: null})
            }
            catch(e){
                setEstado({ loading: false, data: null, error: "Error al buscar" })
            }
        }
        buscar()
    }, [busqueda])

    const handleConfirmar = useCallback((alimentoCalculado: Alimento) => {
        setIngredientes([...ingredientes, alimentoCalculado])
        setAlimentoSelec(null)
    }, [ingredientes])

    const eliminar = useCallback((id: string) => {
        guardarRecetas(recetas.filter(e => e.id !== id))
    }, [recetas, guardarRecetas])


    return(
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6">Crear receta</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-3">
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Nombre de la receta</label>
                    <input 
                        type="text" 
                        value={nombre} 
                        onChange={(e) => setNombre(e.target.value)} 
                        placeholder="Nueva receta"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Buscar ingrediente</label>
                    <input
                        type="text"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        placeholder="Buscar alimentos..."
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                {ingredientes.length > 0 && (
                    <div className="border-t border-gray-100 pt-3">
                        <h3 className="text-sm font-medium text-gray-700 mb-2">Ingredientes añadidos</h3>
                        {ingredientes.map(ing => (
                            <p key={ing.id} className="text-sm text-gray-600 py-1">
                                {ing.nombre} — {Math.round(ing.kcal)} kcal
                            </p>
                        ))}
                    </div>
                )}
            
                {alimentoSelec && <FormularioCantidad alimento={alimentoSelec} onConfirmar={handleConfirmar}></FormularioCantidad>}
        
                {estado.loading && <p>Buscando...</p>}
                {estado.error && <p>{estado.error}</p>}

                {estado.data && <div className="grid grid-cols-2 gap-3">
                {estado.data.map(alimento =>
                    <div key={alimento.id} onClick={() =>
                        setAlimentoSelec(alimento)
                    } className="cursor-pointer hover:opacity-80">
                        <AlimentoCard alimento={alimento}></AlimentoCard>
                    </div>
                    
                )}
                </div>}

                <button type="button" onClick={() => {
                const totales = ingredientes.reduce((acc, ing) => ({
                    kcal: acc.kcal + ing.kcal,
                    proteinas: acc.proteinas + ing.proteinas,
                    carbos: acc.carbos + ing.carbos,
                    grasas: acc.grasas + ing.grasas,
                }), { kcal: 0, proteinas: 0, carbos: 0, grasas: 0 })

                const nuevaReceta: Receta = {
                    id: crypto.randomUUID(),
                    nombre,
                    ingredientes,
                    kcalTotal: totales.kcal,
                    proteinasTotal: totales.proteinas,
                    carbosTotal: totales.carbos,
                    grasasTotal: totales.grasas,
                    raciones: 1,
                }

                guardarRecetas([...recetas, nuevaReceta])
                }}
                className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 w-full"
                >Guardar receta
                </button>
            </div>
            {recetas.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mt-4">
                <h2 className="text-sm font-medium text-gray-700 mb-3">Mis recetas</h2>
                {recetas.map(receta => (
                <div key={receta.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <div>
                    <p className="text-gray-800">{receta.nombre}</p>
                    <p className="text-xs text-gray-500">{Math.round(receta.kcalTotal)} kcal · {receta.ingredientes.length} ingredientes</p>
                    </div>
                    <button onClick={() => eliminar(receta.id)} className="text-xs text-red-500 hover:text-red-700">
                    Eliminar
                    </button>
                </div>
                ))}
            </div>
            )}
        </div>
    )
}

export default Recetas
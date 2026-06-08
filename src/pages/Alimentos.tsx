import type { EstadoRed, Alimento, TipoComida } from "../types"
import { useState, useEffect, useCallback } from "react"
import { useNutri } from "../context/NutriContext"
import { format } from "date-fns"
import { buscarAlimentos } from "../api/client"
import AlimentoCard from "../components/AlimentoCard"
import FormularioCantidad from "../components/FormularioCantidad"



function Alimentos() {

    const [busqueda, setBusqueda] = useState("")
    const [estado, setEstado] = useState<EstadoRed<Alimento[]>>({loading: false, data: null, error: null})
    const [alimentoSelec, setAlimentoSelec] = useState<Alimento | null>(null)
    const [comida, setComida] = useState<TipoComida>("desayuno")
    const {diario, guardarDiario} = useNutri()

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
        if (!alimentoSelec) return
        const entrada = {
            id: crypto.randomUUID(),
            fecha: format(new Date(), "yyyy-MM-dd"),
            tipoComida: comida,
            alimento: alimentoSelec,
            cantidad: 0,
            kcal: alimentoCalculado.kcal,
            proteinas: alimentoCalculado.proteinas,
            carbos: alimentoCalculado.carbos,
            grasas: alimentoCalculado.grasas,
        }
        guardarDiario([...diario, entrada])
    }, [comida, alimentoSelec, diario, guardarDiario])


    return(
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6">Buscar alimentos</h1>

            <div className="flex gap-3 mb-4">
                <input 
                    type="text" 
                    value={busqueda} 
                    onChange={(e) => setBusqueda(e.target.value)} 
                    placeholder="Buscar alimentos..."
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <select 
                value={comida} 
                onChange={(e) => setComida(e.target.value as TipoComida)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                    <option value="desayuno">Desayuno</option>
                    <option value="comida">Comida</option>
                    <option value="cena">Cena</option>
                    <option value="snack">Snack</option>
                </select>
            </div>
            
            {alimentoSelec && <FormularioCantidad alimento={alimentoSelec} onConfirmar={handleConfirmar} />}
        
            {estado.loading && <p>Buscando...</p>}
            {estado.error && <p>{estado.error}</p>}

            {estado.data && <div className="grid grid-cols-2 gap-3 mt-4">
                {estado.data.map(alimento =>
                    <div key={alimento.id} onClick={() =>
                        setAlimentoSelec(alimento)
                    } className="cursor-pointer hover:opacity-80"
                    >
                        <AlimentoCard alimento={alimento}></AlimentoCard>
                    </div>
                    
                )}
                </div>}
        </div>
    )
}

export default Alimentos
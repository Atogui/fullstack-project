import { useState } from "react"
import { format } from "date-fns"
import type { RegistroPeso } from "../types"
import useLocalStorage from "../hooks/useLocalStorage";
import { LineChart, Line, XAxis,YAxis, ResponsiveContainer, CartesianGrid, Tooltip } from "recharts";


function Peso() {

    const hoy = format(new Date(), "yyyy-MM-dd")
    const [peso, setPeso] = useState(70)
    const [fecha, setFecha] = useState(hoy)

    const [registro, guardarRegistro] = useLocalStorage<RegistroPeso[]>("peso",[])
    const [error, setError] = useState<string | null>(null)
    


    return(
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6">Registro de peso</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-4 flex gap-3 items-center">
                <input 
                    type="number" 
                    value={peso} 
                    onChange={(e) => setPeso(Number(e.target.value))}
                    className="border border-gray-300 rounded-lg px-3 py-2 w-32 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input 
                    type="date" 
                    value={fecha} 
                    onChange={(e) => setFecha(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button 
                type="button" 
                onClick={() =>{
                    if (peso <= 0) {
                        setError("El peso no puede ser inferior a 0")
                        return
                    }
                    var pesoLocal: RegistroPeso = {id: crypto.randomUUID(),fecha, peso}
                    guardarRegistro([...registro,pesoLocal])
                    setError(null)
                    }
                }
                className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800"
                >Guardar</button>
            </div>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={registro}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="fecha" />
                        <YAxis />
                        <Tooltip />
                        <Line dataKey="peso" stroke="#1D9E75" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            
        </div>
    )
}

export default Peso
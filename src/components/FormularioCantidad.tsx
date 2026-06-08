import { useState } from "react";
import type { Alimento, FormularioCantidadProps } from "../types";

function FormularioCantidad({alimento, onConfirmar }: FormularioCantidadProps) {
    
    const [cantidad, setCantidad] = useState(100)
  
    return (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 my-4 flex gap-3 items-center">
            <input 
                type="number" 
                placeholder="Cantidad en g" 
                value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-2 w-32 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button onClick={() => {
                const alimentoCalculado: Alimento = {
                    kcal: (alimento.kcal * cantidad) / 100,
                    proteinas: (alimento.proteinas * cantidad) / 100,
                    grasas: (alimento.grasas * cantidad) / 100,
                    carbos: (alimento.carbos * cantidad) / 100,
                    id: alimento.id,
                    nombre: alimento.nombre,
                    fuente: alimento.fuente
                }
                onConfirmar(alimentoCalculado)
                }}
                className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800"
            >Confirmar
            </button>
        </div>
   
  )
}

export default FormularioCantidad
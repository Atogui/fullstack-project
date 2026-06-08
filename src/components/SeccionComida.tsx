import type { SeccionComidaProps } from "../types"

function SeccionComida({ titulo, entradas, onEliminar }: SeccionComidaProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-4 ">
      <h2 className="text-sm font-medium text-gray-700 mb-3">{titulo}</h2>
      {entradas.map(entrada => (
        <div key={entrada.id} className="flex justify-between items-center py-2 border-b border-gray-100">
          <p>{entrada.alimento.nombre} {entrada.kcal} kcal</p>
          <button onClick={() => onEliminar(entrada.id)} className="text-xs text-red-500 hover:text-red-700">Eliminar</button>
        </div>
      ))}
    </div>
  )
}

export default SeccionComida
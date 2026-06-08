import type { AlimentoCardProps } from "../types";

function AlimentoCard({ alimento }: AlimentoCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 max-w-sm">
      <p>{alimento.nombre}</p>
      <p>{alimento.kcal} kcal</p>
      <p>Proteínas: {alimento.proteinas}g</p>
      <p>Carbohidratos: {alimento.carbos}g</p>
      <p>Grasas: {alimento.grasas}g</p>
    </div>
  )
}

export default AlimentoCard
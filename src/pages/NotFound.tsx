import { Link } from "react-router-dom"

function Notfound() {
  return (
    <div className="p-6 max-w-4xl mx-auto flex flex-col items-center justify-center h-full text-center">
      <h1 className="text-6xl font-bold text-green-700 mb-2">404</h1>
      <p className="text-lg text-gray-700 mb-1">Página no encontrada</p>
      <p className="text-sm text-gray-500 mb-6">La página que buscas no existe o ha sido movida.</p>
      <Link to="/" className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800">
        Volver al inicio
      </Link>
    </div>
  )
}

export default Notfound
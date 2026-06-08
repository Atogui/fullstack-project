import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Dashboard from "./pages/Dashboard"
import Diario from "./pages/Diario"
import Objetivos from "./pages/Objetivos"
import Peso from "./pages/Peso"
import Recetas from "./pages/Recetas"
import Alimentos from "./pages/Alimentos"
import Notfound from "./pages/NotFound"

function App() {
  return (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/diario" element={<Diario />} />
        <Route path="/objetivos" element={<Objetivos />} />
        <Route path="/peso" element={<Peso />} />
        <Route path="/recetas" element={<Recetas />} />
        <Route path="/alimentos" element={<Alimentos />} />
        <Route path="/*" element={<Notfound />} />
      </Route>
    </Routes>
  </BrowserRouter>
  )
}

export default App
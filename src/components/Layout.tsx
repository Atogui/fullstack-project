import type { SideLink } from "../types"
import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"

function Layout() {
    const links: SideLink[] = [
        {nombre: "Dashboard", ruta: "/" },
        {nombre: "Diario", ruta: "/diario" },
        {nombre: "Recetas", ruta: "/recetas" },
        {nombre: "Alimentos", ruta: "/alimentos" },
        {nombre: "Peso", ruta: "/peso" },
        {nombre: "Objetivos", ruta: "/objetivos" },
    ]

    return(
        <div className="flex flex-col md:flex-row h-screen">
            <Sidebar links={links}/>
            <div className="flex-1 overflow-auto">
                <Outlet/>
            </div> 
        </div>
    )
}
export default Layout
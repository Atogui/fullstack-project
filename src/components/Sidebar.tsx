import { NavLink } from "react-router-dom"
import type { SidebarProps } from "../types"


function Sidebar({links}: SidebarProps) {
    return (
        <div className="w-full h-auto md:w-60 md:h-full bg-green-900 flex flex-row md:flex-col overflow-x-auto">
            {links.map(link => (
                <NavLink to={link.ruta} key={link.nombre} className={({ isActive }) => isActive ? "block px-4 py-3 text-white bg-green-700 hover:bg-green-600" : "block px-4 py-3 text-white hover:bg-green-800 whitespace-nowrap"} >{link.nombre}</NavLink>
            ))}
        </div>
    )
}


export default Sidebar
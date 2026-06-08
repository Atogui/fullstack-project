import { useState } from "react"

function useLocalStorage<T>(clave: string, valorInicial: T) {

    const [valor, setValor] = useState<T>(
        JSON.parse(localStorage.getItem(clave) ?? "null") ?? valorInicial
    ) 

    function guardar(nuevoValor: T) {
        localStorage.setItem(clave, JSON.stringify(nuevoValor))
        setValor(nuevoValor)
    }

    return [valor, guardar] as const
}

export default useLocalStorage
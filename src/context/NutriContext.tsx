import { createContext, useContext} from "react";
import type { EntradaDiario, NutriContextType } from "../types";
import type { NutriProviderProps } from "../types";
import useLocalStorage from "../hooks/useLocalStorage";

const NutriContext = createContext<NutriContextType | null>(null)

function NutriProvider({children}: NutriProviderProps){

    const [objetivos, guardarObjetivos] = useLocalStorage("objetivos", {
        kcalDiarias: 2000,
        proteinas: 150,
        carbos: 250,
        grasas: 65,
        pesoMeta: 75
    })

    const [diario, guardarDiario] = useLocalStorage<EntradaDiario[]>("diario",[])


    return(

        <NutriContext.Provider value={{diario, guardarDiario, objetivos, guardarObjetivos}}>
            {children}
        </NutriContext.Provider>

    )
}

function useNutri() {
    const context = useContext(NutriContext)
    if (!context) throw new Error("useNutri debe usarse dentro de NutriProvider")
    return context
}

export {useNutri}
export default NutriProvider
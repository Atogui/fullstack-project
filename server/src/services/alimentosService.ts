import { alimentos } from "./alimentosData";

export function getAlimentos(query?: string){
    if (query) {
        return alimentos.filter(alimento =>
            alimento.nombre.toLowerCase().includes(query.toLowerCase()))        
    }
    return alimentos
}

export function getAlimentoById(id: string){
    return alimentos.find(alimento =>
        alimento.id === id
    )
}


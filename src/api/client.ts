import type { Alimento, ApiResponse } from "../types";

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api/v1'

// ─── Función base ─────────────────────────────────────────────────────────────

async function request<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`)

    if(!response.ok) {
        const error = await response.json()
        throw new Error(error.error ?? 'Error desconocido')
    }

    const json: ApiResponse<T> = await response.json()
    return json.data
} 

// ─── Alimentos (backend propio) ───────────────────────────────────────────────
export async function getAlimentos(): Promise<Alimento[]> {
  return request<Alimento[]>('/alimentos')
}

export async function getAlimentoById(id: string): Promise<Alimento>{
    return request<Alimento>(`/alimentos/${id}`)
}

export async function buscarAlimentosLocales(query: string): Promise<Alimento[]> {
  return request<Alimento[]>(`/alimentos?q=${encodeURIComponent(query)}`)
}

// ─── Open Food Facts ──────────────────────────────────────────────────────────
export async function buscarEnOpenFoodFacts(query: string): Promise<Alimento[]> {
  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=10&lc=es`

  const response = await fetch(url)
  if (!response.ok) throw new Error('Error al conectar con Open Food Facts')

  const json = await response.json()

  // Mapeamos la respuesta al tipo Alimento propio
  return json.products
    .filter((p: any) => p.product_name && p.nutriments)
    .map((p: any): Alimento => ({
      id: p.id ?? p.code,
      nombre: p.product_name,
      kcal: Math.round(p.nutriments['energy-kcal_100g'] ?? 0),
      proteinas: Math.round(p.nutriments['proteins_100g'] ?? 0),
      carbos: Math.round(p.nutriments['carbohydrates_100g'] ?? 0),
      grasas: Math.round(p.nutriments['fat_100g'] ?? 0),
      fuente: 'openfoodfacts'
    }))
}

// ─── Combinar ambas fuentes ───────────────────────────────────────────────────
export async function buscarAlimentos(query: string): Promise<Alimento[]> {
  const [locales, externos] = await Promise.allSettled([
    buscarAlimentosLocales(query),
    buscarEnOpenFoodFacts(query)
  ])

  const resultadosLocales = locales.status === 'fulfilled' ? locales.value : []
  const resultadosExternos = externos.status === 'fulfilled' ? externos.value : []

  return [...resultadosLocales, ...resultadosExternos]
}
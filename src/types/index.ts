// ─── Alimento ───────────────────────────────────────────────────────────────
export interface Alimento {
    id: string
    nombre: string
    kcal: number        // por 100g
    proteinas: number   // por 100g
    carbos: number      // por 100g
    grasas: number      // por 100g
    fuente: 'local' | 'openfoodfacts' | 'usuario'
}

// ─── Ingrediente (alimento con cantidad dentro de una receta) ────────────────
export interface Ingrediente {
  alimento: Alimento
  cantidad: number    // en gramos
}

// ─── Receta ──────────────────────────────────────────────────────────────────
export interface Receta {
  id: string
  nombre: string
  ingredientes: Alimento[]
  kcalTotal: number
  proteinasTotal: number
  carbosTotal: number
  grasasTotal: number
  raciones: number
}

// ─── Entrada del diario ──────────────────────────────────────────────────────
export type TipoComida = 'desayuno' | 'comida' | 'cena' | 'snack'

export interface EntradaDiario {
    id: string
    fecha: string       // formato ISO: "2025-05-19"
    tipoComida: TipoComida
    alimento: Alimento
    cantidad: number    // en gramos
    kcal: number        //calculado al registrar
    proteinas: number
    carbos: number      
    grasas: number
}

// ─── Registro de peso ────────────────────────────────────────────────────────
export interface RegistroPeso {
  id: string
  fecha: string       // formato ISO: "2025-05-19"
  peso: number        // en kg
}

// ─── Objetivos ───────────────────────────────────────────────────────────────
export interface Objetivos {
  kcalDiarias: number
  proteinas: number   // en gramos
  carbos: number      // en gramos
  grasas: number      // en gramos
  pesoMeta: number    // en kg
}

// ─── Respuestas de la API ─────────────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T
  mensaje?: string
}

export interface ApiError {
  error: string
  codigo: number
}


// ─── Estados de red ──────────────────────────────────────────────────────────
export interface EstadoRed<T> {
  loading: boolean
  data: T | null
  error: string | null
}

// ─── Props de Sidebar ──────────────────────────────────────────────────────────
export interface SideLink {
  nombre: string
  ruta: string
}

export interface SidebarProps {
  links: SideLink[]
}

// ─── Props de MacroProgressBar ──────────────────────────────────────────────────────────

export interface MacroProgressBarProps {
  nombre: string
  actual: number
  objetivo: number
  color: string
}

// ─── Props de AlimentoCard ──────────────────────────────────────────────────────────

export interface AlimentoCardProps {
  alimento: Alimento
}

// ─── Props de FormularioCantidad ──────────────────────────────────────────────────────────

export interface FormularioCantidadProps {
  alimento: Alimento
  onConfirmar: (alimento: Alimento) => void
}

// ─── Context API ──────────────────────────────────────────────────────────

export interface NutriContextType {
  diario: EntradaDiario[]
  guardarDiario: (diario: EntradaDiario[]) => void
  objetivos: Objetivos
  guardarObjetivos: (objetivos: Objetivos) => void
}

// ─── Props de NutriProvider──────────────────────────────────────────────────────────

export interface NutriProviderProps {
  children: React.ReactNode
}

// ─── Props de SeccionComida──────────────────────────────────────────────────────────

export interface SeccionComidaProps {
  titulo: string
  entradas: EntradaDiario[]
  onEliminar: (id: string) => void
}
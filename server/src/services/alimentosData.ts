// Datos de ejemplo de alimentos servidos por el backend.
// Valores nutricionales aproximados por cada 100 g de producto.

export interface AlimentoData {
  id: string
  nombre: string
  kcal: number
  proteinas: number
  carbos: number
  grasas: number
  fuente: "local"
}

export const alimentos: AlimentoData[] = [
  // Carnes y aves
  { id: "1", nombre: "Pechuga de pollo", kcal: 165, proteinas: 31, carbos: 0, grasas: 3.6, fuente: "local" },
  { id: "2", nombre: "Muslo de pollo", kcal: 209, proteinas: 26, carbos: 0, grasas: 11, fuente: "local" },
  { id: "3", nombre: "Carne de ternera magra", kcal: 250, proteinas: 26, carbos: 0, grasas: 15, fuente: "local" },
  { id: "4", nombre: "Lomo de cerdo", kcal: 242, proteinas: 27, carbos: 0, grasas: 14, fuente: "local" },
  { id: "5", nombre: "Pavo (pechuga)", kcal: 135, proteinas: 30, carbos: 0, grasas: 1, fuente: "local" },

  // Pescados
  { id: "6", nombre: "Salmón", kcal: 208, proteinas: 20, carbos: 0, grasas: 13, fuente: "local" },
  { id: "7", nombre: "Atún al natural", kcal: 116, proteinas: 26, carbos: 0, grasas: 1, fuente: "local" },
  { id: "8", nombre: "Merluza", kcal: 90, proteinas: 18, carbos: 0, grasas: 2, fuente: "local" },
  { id: "9", nombre: "Bacalao", kcal: 82, proteinas: 18, carbos: 0, grasas: 0.7, fuente: "local" },
  { id: "10", nombre: "Gambas", kcal: 99, proteinas: 24, carbos: 0, grasas: 0.3, fuente: "local" },

  // Huevos y lácteos
  { id: "11", nombre: "Huevo entero", kcal: 155, proteinas: 13, carbos: 1.1, grasas: 11, fuente: "local" },
  { id: "12", nombre: "Clara de huevo", kcal: 52, proteinas: 11, carbos: 0.7, grasas: 0.2, fuente: "local" },
  { id: "13", nombre: "Leche entera", kcal: 61, proteinas: 3.2, carbos: 4.8, grasas: 3.3, fuente: "local" },
  { id: "14", nombre: "Leche desnatada", kcal: 35, proteinas: 3.4, carbos: 5, grasas: 0.1, fuente: "local" },
  { id: "15", nombre: "Yogur natural", kcal: 59, proteinas: 10, carbos: 3.6, grasas: 0.4, fuente: "local" },
  { id: "16", nombre: "Queso fresco batido", kcal: 72, proteinas: 12, carbos: 4, grasas: 0.2, fuente: "local" },
  { id: "17", nombre: "Queso curado", kcal: 380, proteinas: 25, carbos: 1.4, grasas: 31, fuente: "local" },

  // Cereales y derivados
  { id: "18", nombre: "Arroz blanco cocido", kcal: 130, proteinas: 2.7, carbos: 28, grasas: 0.3, fuente: "local" },
  { id: "19", nombre: "Arroz integral cocido", kcal: 111, proteinas: 2.6, carbos: 23, grasas: 0.9, fuente: "local" },
  { id: "20", nombre: "Pasta cocida", kcal: 131, proteinas: 5, carbos: 25, grasas: 1.1, fuente: "local" },
  { id: "21", nombre: "Pan blanco", kcal: 265, proteinas: 9, carbos: 49, grasas: 3.2, fuente: "local" },
  { id: "22", nombre: "Pan integral", kcal: 247, proteinas: 13, carbos: 41, grasas: 3.4, fuente: "local" },
  { id: "23", nombre: "Avena en copos", kcal: 389, proteinas: 17, carbos: 66, grasas: 7, fuente: "local" },
  { id: "24", nombre: "Quinoa cocida", kcal: 120, proteinas: 4.4, carbos: 21, grasas: 1.9, fuente: "local" },

  // Legumbres
  { id: "25", nombre: "Lentejas cocidas", kcal: 116, proteinas: 9, carbos: 20, grasas: 0.4, fuente: "local" },
  { id: "26", nombre: "Garbanzos cocidos", kcal: 164, proteinas: 9, carbos: 27, grasas: 2.6, fuente: "local" },
  { id: "27", nombre: "Alubias cocidas", kcal: 127, proteinas: 9, carbos: 23, grasas: 0.5, fuente: "local" },

  // Verduras y hortalizas
  { id: "28", nombre: "Brócoli", kcal: 34, proteinas: 2.8, carbos: 7, grasas: 0.4, fuente: "local" },
  { id: "29", nombre: "Espinacas", kcal: 23, proteinas: 2.9, carbos: 3.6, grasas: 0.4, fuente: "local" },
  { id: "30", nombre: "Tomate", kcal: 18, proteinas: 0.9, carbos: 3.9, grasas: 0.2, fuente: "local" },
  { id: "31", nombre: "Lechuga", kcal: 15, proteinas: 1.4, carbos: 2.9, grasas: 0.2, fuente: "local" },
  { id: "32", nombre: "Zanahoria", kcal: 41, proteinas: 0.9, carbos: 10, grasas: 0.2, fuente: "local" },
  { id: "33", nombre: "Patata cocida", kcal: 87, proteinas: 1.9, carbos: 20, grasas: 0.1, fuente: "local" },

  // Frutas
  { id: "34", nombre: "Plátano", kcal: 89, proteinas: 1.1, carbos: 23, grasas: 0.3, fuente: "local" },
  { id: "35", nombre: "Manzana", kcal: 52, proteinas: 0.3, carbos: 14, grasas: 0.2, fuente: "local" },
  { id: "36", nombre: "Naranja", kcal: 47, proteinas: 0.9, carbos: 12, grasas: 0.1, fuente: "local" },
  { id: "37", nombre: "Fresas", kcal: 32, proteinas: 0.7, carbos: 7.7, grasas: 0.3, fuente: "local" },

  // Frutos secos y grasas
  { id: "38", nombre: "Almendras", kcal: 579, proteinas: 21, carbos: 22, grasas: 50, fuente: "local" },
  { id: "39", nombre: "Aceite de oliva", kcal: 884, proteinas: 0, carbos: 0, grasas: 100, fuente: "local" },
  { id: "40", nombre: "Aguacate", kcal: 160, proteinas: 2, carbos: 9, grasas: 15, fuente: "local" },
]
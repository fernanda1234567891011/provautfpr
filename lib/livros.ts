export type Livro = {
  id: string
  genero: string
  pagina: number
}

export type LivroInput = Omit<Livro, "id">

export const GENEROS = [
  "Romance",
  "Ficção científica",
  "Fantasia",
  "Suspense",
  "Terror",
  "Biografia",
  "História",
  "Poesia",
  "Autoajuda",
  "Técnico",
] as const

export type Livro = {
  id: number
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

export const LIVROS_INICIAIS: Livro[] = [
  { id: 1, genero: "Romance", pagina: 320 },
  { id: 2, genero: "Ficção científica", pagina: 412 },
  { id: 3, genero: "Biografia", pagina: 256 },
]

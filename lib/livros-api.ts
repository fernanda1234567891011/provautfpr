import type { Livro, LivroInput } from "@/lib/livros"

export const API_URL = "https://6b106ff1c997849d0c51c9ac.mockapi.io/livros"

type LivroApi = {
  id: string
  genero: string
  pagina: number | string
}

function normalizar(livro: LivroApi): Livro {
  return {
    id: String(livro.id),
    genero: livro.genero,
    pagina: Number(livro.pagina) || 0,
  }
}

async function requisitar<T>(url: string, init?: RequestInit): Promise<T> {
  let resposta: Response
  try {
    resposta = await fetch(url, {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
    })
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique sua conexão.")
  }

  if (!resposta.ok) {
    if (resposta.status === 404) {
      throw new Error("Registro não encontrado na API.")
    }
    throw new Error(`A API respondeu com erro (${resposta.status}).`)
  }

  return (await resposta.json()) as T
}

export async function listarLivros(): Promise<Livro[]> {
  const dados = await requisitar<LivroApi[]>(API_URL, { cache: "no-store" })
  return dados.map(normalizar)
}

export async function criarLivro(dados: LivroInput): Promise<Livro> {
  const criado = await requisitar<LivroApi>(API_URL, {
    method: "POST",
    body: JSON.stringify(dados),
  })
  return normalizar(criado)
}

export async function atualizarLivro(
  id: string,
  dados: LivroInput,
): Promise<Livro> {
  const atualizado = await requisitar<LivroApi>(
    `${API_URL}/${encodeURIComponent(id)}`,
    { method: "PUT", body: JSON.stringify(dados) },
  )
  return normalizar(atualizado)
}

export async function excluirLivro(id: string): Promise<void> {
  await requisitar<LivroApi>(`${API_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  })
}

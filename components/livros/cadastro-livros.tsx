"use client"

import { useState } from "react"
import useSWR from "swr"
import { toast } from "sonner"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Livro, LivroInput } from "@/lib/livros"
import {
  atualizarLivro,
  criarLivro,
  excluirLivro,
  listarLivros,
} from "@/lib/livros-api"
import { EditarLivroDialog } from "./editar-livro-dialog"
import { ExcluirLivroDialog } from "./excluir-livro-dialog"
import { LivroForm } from "./livro-form"
import { LivrosTable } from "./livros-table"

function mensagemDeErro(erro: unknown) {
  return erro instanceof Error ? erro.message : "Ocorreu um erro inesperado."
}

export function CadastroLivros() {
  const {
    data: livros = [],
    error,
    isLoading,
    isValidating,
    mutate,
  } = useSWR<Livro[], Error>("livros", listarLivros, {
    revalidateOnFocus: false,
  })
  const [livroEditando, setLivroEditando] = useState<Livro | null>(null)
  const [livroExcluindo, setLivroExcluindo] = useState<Livro | null>(null)
  const [excluindo, setExcluindo] = useState(false)

  async function cadastrar(dados: LivroInput) {
    try {
      const novo = await criarLivro(dados)
      await mutate()
      toast.success(`Livro #${novo.id} cadastrado com sucesso.`)
      return true
    } catch (erro) {
      toast.error("Falha ao cadastrar o livro.", {
        description: mensagemDeErro(erro),
      })
      return false
    }
  }

  async function salvarEdicao(id: string, dados: LivroInput) {
    try {
      await atualizarLivro(id, dados)
      await mutate()
      setLivroEditando(null)
      toast.success(`Livro #${id} atualizado com sucesso.`)
      return true
    } catch (erro) {
      toast.error("Falha ao atualizar o livro.", {
        description: mensagemDeErro(erro),
      })
      return false
    }
  }

  async function excluir(id: string) {
    setExcluindo(true)
    try {
      await excluirLivro(id)
      await mutate()
      setLivroExcluindo(null)
      toast.success(`Livro #${id} excluído com sucesso.`)
    } catch (erro) {
      toast.error("Falha ao excluir o livro.", {
        description: mensagemDeErro(erro),
      })
    } finally {
      setExcluindo(false)
    }
  }

  const totalPaginas = livros.reduce((soma, livro) => soma + livro.pagina, 0)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start">
      <Card>
        <CardHeader>
          <CardTitle>Novo livro</CardTitle>
          <CardDescription>
            Preencha os campos para cadastrar um registro.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LivroForm rotuloEnviar="Cadastrar" onSubmit={cadastrar} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Livros cadastrados</CardTitle>
          <CardDescription aria-live="polite">
            {isLoading
              ? "Carregando registros..."
              : error
                ? "Não foi possível carregar os registros."
                : `${livros.length} ${livros.length === 1 ? "registro" : "registros"} · ${totalPaginas.toLocaleString("pt-BR")} páginas no total`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LivrosTable
            livros={livros}
            carregando={isLoading}
            atualizando={isValidating && !isLoading}
            erro={error?.message}
            onTentarNovamente={() => mutate()}
            onEditar={setLivroEditando}
            onExcluir={setLivroExcluindo}
          />
        </CardContent>
      </Card>

      <EditarLivroDialog
        livro={livroEditando}
        onFechar={() => setLivroEditando(null)}
        onSalvar={salvarEdicao}
      />
      <ExcluirLivroDialog
        livro={livroExcluindo}
        excluindo={excluindo}
        onFechar={() => setLivroExcluindo(null)}
        onConfirmar={excluir}
      />
    </div>
  )
}

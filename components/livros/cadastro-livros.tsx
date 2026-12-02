"use client"

import { useState } from "react"
import { toast } from "sonner"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { LIVROS_INICIAIS, type Livro, type LivroInput } from "@/lib/livros"
import { EditarLivroDialog } from "./editar-livro-dialog"
import { ExcluirLivroDialog } from "./excluir-livro-dialog"
import { LivroForm } from "./livro-form"
import { LivrosTable } from "./livros-table"

export function CadastroLivros() {
  const [livros, setLivros] = useState<Livro[]>(LIVROS_INICIAIS)
  const [livroEditando, setLivroEditando] = useState<Livro | null>(null)
  const [livroExcluindo, setLivroExcluindo] = useState<Livro | null>(null)

  function cadastrar(dados: LivroInput) {
    const proximoId = livros.reduce((maior, l) => Math.max(maior, l.id), 0) + 1
    setLivros((atuais) => [...atuais, { id: proximoId, ...dados }])
    toast.success(`Livro #${proximoId} cadastrado.`)
  }

  function salvarEdicao(id: number, dados: LivroInput) {
    setLivros((atuais) =>
      atuais.map((livro) => (livro.id === id ? { ...livro, ...dados } : livro)),
    )
    setLivroEditando(null)
    toast.success(`Livro #${id} atualizado.`)
  }

  function excluir(id: number) {
    setLivros((atuais) => atuais.filter((livro) => livro.id !== id))
    setLivroExcluindo(null)
    toast.success(`Livro #${id} excluído.`)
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
          <CardDescription>
            {livros.length} {livros.length === 1 ? "registro" : "registros"}
            {" · "}
            {totalPaginas.toLocaleString("pt-BR")} páginas no total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LivrosTable
            livros={livros}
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
        onFechar={() => setLivroExcluindo(null)}
        onConfirmar={excluir}
      />
    </div>
  )
}

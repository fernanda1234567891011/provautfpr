import {
  AlertCircle,
  BookOpen,
  Loader2,
  Pencil,
  RefreshCw,
  Trash2,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Livro } from "@/lib/livros"

type LivrosTableProps = {
  livros: Livro[]
  carregando: boolean
  atualizando: boolean
  erro?: string
  onTentarNovamente: () => void
  onEditar: (livro: Livro) => void
  onExcluir: (livro: Livro) => void
}

export function LivrosTable({
  livros,
  carregando,
  atualizando,
  erro,
  onTentarNovamente,
  onEditar,
  onExcluir,
}: LivrosTableProps) {
  if (carregando) {
    return (
      <div
        className="flex items-center justify-center gap-2 rounded-lg border px-6 py-12 text-sm text-muted-foreground"
        role="status"
      >
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        Carregando livros...
      </div>
    )
  }

  if (erro && livros.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-3 rounded-lg border border-destructive/40 px-6 py-12 text-center"
        role="alert"
      >
        <AlertCircle className="size-8 text-destructive" aria-hidden="true" />
        <p className="font-medium">Erro ao carregar os livros</p>
        <p className="text-sm text-muted-foreground">{erro}</p>
        <Button variant="outline" size="sm" onClick={onTentarNovamente}>
          <RefreshCw aria-hidden="true" />
          Tentar novamente
        </Button>
      </div>
    )
  }

  if (livros.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-12 text-center">
        <BookOpen className="size-8 text-muted-foreground" aria-hidden="true" />
        <p className="font-medium">Nenhum livro cadastrado</p>
        <p className="text-sm text-muted-foreground">
          Use o formulário para cadastrar o primeiro registro.
        </p>
      </div>
    )
  }

  return (
    <div
      className="overflow-x-auto rounded-lg border transition-opacity data-[atualizando=true]:opacity-60"
      data-atualizando={atualizando}
      aria-busy={atualizando}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-20">ID</TableHead>
            <TableHead>Gênero</TableHead>
            <TableHead className="text-right">Páginas</TableHead>
            <TableHead className="w-28 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {livros.map((livro) => (
            <TableRow key={livro.id}>
              <TableCell className="font-mono text-muted-foreground">
                #{livro.id}
              </TableCell>
              <TableCell>
                <Badge variant="secondary">{livro.genero}</Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {livro.pagina.toLocaleString("pt-BR")}
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEditar(livro)}
                    aria-label={`Editar livro #${livro.id}`}
                  >
                    <Pencil aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => onExcluir(livro)}
                    aria-label={`Excluir livro #${livro.id}`}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

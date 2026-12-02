"use client"

import { Loader2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Livro } from "@/lib/livros"

type ExcluirLivroDialogProps = {
  livro: Livro | null
  excluindo: boolean
  onFechar: () => void
  onConfirmar: (id: string) => void
}

export function ExcluirLivroDialog({
  livro,
  excluindo,
  onFechar,
  onConfirmar,
}: ExcluirLivroDialogProps) {
  return (
    <AlertDialog
      open={livro !== null}
      onOpenChange={(aberto) => !aberto && !excluindo && onFechar()}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir livro?</AlertDialogTitle>
          <AlertDialogDescription>
            {livro
              ? `O registro #${livro.id} (${livro.genero}, ${livro.pagina} páginas) será removido permanentemente.`
              : null}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={excluindo}>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={excluindo}
            aria-busy={excluindo}
            onClick={() => livro && onConfirmar(livro.id)}
          >
            {excluindo && (
              <Loader2 className="animate-spin" aria-hidden="true" />
            )}
            {excluindo ? "Excluindo..." : "Excluir"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

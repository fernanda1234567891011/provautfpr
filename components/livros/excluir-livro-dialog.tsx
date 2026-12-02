"use client"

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
  onFechar: () => void
  onConfirmar: (id: number) => void
}

export function ExcluirLivroDialog({
  livro,
  onFechar,
  onConfirmar,
}: ExcluirLivroDialogProps) {
  return (
    <AlertDialog
      open={livro !== null}
      onOpenChange={(aberto) => !aberto && onFechar()}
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
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => livro && onConfirmar(livro.id)}
          >
            Excluir
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

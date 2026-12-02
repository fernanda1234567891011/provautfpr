"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Livro, LivroInput } from "@/lib/livros"
import { LivroForm } from "./livro-form"

type EditarLivroDialogProps = {
  livro: Livro | null
  onFechar: () => void
  onSalvar: (id: string, dados: LivroInput) => Promise<boolean>
}

export function EditarLivroDialog({
  livro,
  onFechar,
  onSalvar,
}: EditarLivroDialogProps) {
  return (
    <Dialog open={livro !== null} onOpenChange={(aberto) => !aberto && onFechar()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Editar livro</DialogTitle>
          <DialogDescription>
            {livro ? `Altere os dados do registro #${livro.id}.` : null}
          </DialogDescription>
        </DialogHeader>
        {livro && (
          <LivroForm
            key={livro.id}
            valoresIniciais={{ genero: livro.genero, pagina: livro.pagina }}
            rotuloEnviar="Salvar alterações"
            onCancelar={onFechar}
            onSubmit={(dados) => onSalvar(livro.id, dados)}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

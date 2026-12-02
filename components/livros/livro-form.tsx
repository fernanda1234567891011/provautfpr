"use client"

import { useId, useState } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { GENEROS, type LivroInput } from "@/lib/livros"

type LivroFormProps = {
  valoresIniciais?: LivroInput
  rotuloEnviar: string
  onSubmit: (dados: LivroInput) => Promise<boolean>
  onCancelar?: () => void
}

const generoItems = GENEROS.map((genero) => ({ label: genero, value: genero }))

export function LivroForm({
  valoresIniciais,
  rotuloEnviar,
  onSubmit,
  onCancelar,
}: LivroFormProps) {
  const idBase = useId()
  const [genero, setGenero] = useState<string | null>(
    valoresIniciais?.genero ?? null,
  )
  const [pagina, setPagina] = useState(
    valoresIniciais ? String(valoresIniciais.pagina) : "",
  )
  const [erros, setErros] = useState<{ genero?: string; pagina?: string }>({})
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (enviando) return
    const paginas = Number(pagina)
    const novosErros: typeof erros = {}

    if (!genero) novosErros.genero = "Selecione um gênero."
    if (!pagina || !Number.isInteger(paginas) || paginas <= 0) {
      novosErros.pagina = "Informe um número inteiro maior que zero."
    }

    setErros(novosErros)
    if (Object.keys(novosErros).length > 0 || !genero) return

    setEnviando(true)
    const sucesso = await onSubmit({ genero, pagina: paginas })
    setEnviando(false)

    if (sucesso && !valoresIniciais) {
      setGenero(null)
      setPagina("")
    }
  }

  const generoId = `${idBase}-genero`
  const paginaId = `${idBase}-pagina`

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor={generoId}>Gênero</Label>
        <Select
          items={generoItems}
          value={genero}
          onValueChange={(valor) => setGenero(valor as string | null)}
        >
          <SelectTrigger
            id={generoId}
            className="w-full"
            aria-invalid={Boolean(erros.genero)}
            aria-describedby={erros.genero ? `${generoId}-erro` : undefined}
          >
            <SelectValue placeholder="Selecione o gênero" />
          </SelectTrigger>
          <SelectContent>
            {generoItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {erros.genero && (
          <p id={`${generoId}-erro`} className="text-sm text-destructive">
            {erros.genero}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={paginaId}>Páginas</Label>
        <Input
          id={paginaId}
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          placeholder="Ex.: 250"
          value={pagina}
          onChange={(event) => setPagina(event.target.value)}
          aria-invalid={Boolean(erros.pagina)}
          aria-describedby={erros.pagina ? `${paginaId}-erro` : undefined}
        />
        {erros.pagina && (
          <p id={`${paginaId}-erro`} className="text-sm text-destructive">
            {erros.pagina}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancelar && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancelar}
            disabled={enviando}
          >
            Cancelar
          </Button>
        )}
        <Button type="submit" disabled={enviando} aria-busy={enviando}>
          {enviando && (
            <Loader2 className="animate-spin" aria-hidden="true" />
          )}
          {enviando ? "Salvando..." : rotuloEnviar}
        </Button>
      </div>
    </form>
  )
}

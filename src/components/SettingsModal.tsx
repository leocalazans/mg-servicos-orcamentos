import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, Download, Upload } from 'lucide-react'
import type { Company, Store } from '../types'
import { parseBackup } from '../lib/storage'
import { Modal } from './Modal'
import logo from '../assets/logo_mg.png'

interface SettingsModalProps {
  open: boolean
  company: Company
  quoteCount: number
  onClose: () => void
  onSave: (company: Company) => void
  onExport: () => void
  onRestore: (store: Store) => void
}

export function SettingsModal({
  open,
  company,
  quoteCount,
  onClose,
  onSave,
  onExport,
  onRestore,
}: SettingsModalProps) {
  const [draft, setDraft] = useState(company)
  const [pending, setPending] = useState<Store | null>(null)
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setDraft(company)
      setPending(null)
      setError('')
    }
  }, [open, company])

  const update = (patch: Partial<Company>) => setDraft((current) => ({ ...current, ...patch }))

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setError('')
    setPending(null)
    try {
      const text = await file.text()
      const parsed = parseBackup(text)
      if (!parsed) {
        setError('Arquivo inválido. Selecione um backup exportado por este painel.')
        return
      }
      setPending(parsed)
    } catch {
      setError('Não foi possível ler o arquivo selecionado.')
    } finally {
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Dados da empresa"
      eyebrow="Identidade do orçamento"
      footer={
        <div className="flex items-center justify-end gap-2">
          <button type="button" className="btn btn-quiet" onClick={onClose}>
            Cancelar
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onSave({ ...draft, name: draft.name.trim(), tagline: draft.tagline.trim() })}
          >
            Salvar alterações
          </button>
        </div>
      }
    >
      <div className="mb-5 flex items-center gap-3 rounded-xl border border-line-soft bg-[#FBFAF6] p-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-white p-1">
          <img src={logo} alt="" className="h-full w-full object-contain" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-[14px] font-semibold uppercase tracking-[0.05em] text-navy">
            {draft.name.trim() || 'Nome da empresa'}
          </p>
          <p className="truncate text-[10.5px] text-muted">
            {draft.tagline.trim() || 'Especialidades e assinatura'}
          </p>
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label" htmlFor="company-name">
            Nome da empresa
          </label>
          <input
            id="company-name"
            className="input"
            value={draft.name}
            onChange={(event) => update({ name: event.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="company-tagline">
            Assinatura / especialidades
          </label>
          <input
            id="company-tagline"
            className="input"
            value={draft.tagline}
            onChange={(event) => update({ tagline: event.target.value })}
            placeholder="CIVIL | ELÉTRICA | HIDRÁULICA"
          />
          <p className="field-hint">Aparece no rodapé de todos os orçamentos.</p>
        </div>
        <div>
          <label className="label" htmlFor="company-responsible">
            Responsável
          </label>
          <input
            id="company-responsible"
            className="input"
            value={draft.responsible}
            onChange={(event) => update({ responsible: event.target.value })}
          />
        </div>
        <div>
          <label className="label" htmlFor="company-phone">
            Telefone
          </label>
          <input
            id="company-phone"
            className="input"
            value={draft.phone}
            onChange={(event) => update({ phone: event.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="company-email">
            E-mail
          </label>
          <input
            id="company-email"
            type="email"
            className="input"
            value={draft.email}
            onChange={(event) => update({ email: event.target.value })}
          />
        </div>
      </div>

      <div className="mt-6 border-t border-line-soft pt-4">
        <h3 className="text-[12.5px] font-semibold text-ink">Backup dos orçamentos</h3>
        <p className="mt-1 text-[11px] leading-relaxed text-muted">
          {quoteCount} {quoteCount === 1 ? 'orçamento salvo' : 'orçamentos salvos'} neste
          navegador. Exporte um arquivo para guardar uma cópia ou levar para outro computador.
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button type="button" className="btn btn-outline h-9" onClick={onExport}>
            <Download size={14} />
            Exportar backup
          </button>
          <label className="btn btn-outline h-9 cursor-pointer">
            <Upload size={14} />
            Restaurar backup
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(event) => void handleFile(event.target.files?.[0])}
            />
          </label>
        </div>

        {error && (
          <p className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-danger">
            <AlertTriangle size={13} className="mt-0.5 shrink-0" />
            {error}
          </p>
        )}

        {pending && (
          <div className="mt-2.5 rounded-lg border border-[#F1D2B8] bg-orange-soft p-3">
            <p className="text-[11.5px] leading-relaxed text-[#8A4A12]">
              Backup válido com {pending.quotes.length}{' '}
              {pending.quotes.length === 1 ? 'orçamento' : 'orçamentos'}. Restaurar substitui
              todos os dados atuais deste navegador.
            </p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                className="btn h-8 bg-[#8A4A12] px-3 text-[11.5px] text-white hover:bg-[#713C0E]"
                onClick={() => {
                  onRestore(pending)
                  setPending(null)
                }}
              >
                Restaurar agora
              </button>
              <button
                type="button"
                className="btn btn-quiet h-8 px-3 text-[11.5px]"
                onClick={() => setPending(null)}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FilePlus2, Menu, Plus } from 'lucide-react'
import type { Company, Quote, Store } from './types'
import { createQuote, nextQuoteNumber, uid } from './lib/defaults'
import { brl, cx, quoteTotal, sanitizeFileName, sentence } from './lib/format'
import { downloadBackup, loadStore, saveStore } from './lib/storage'
import type { QuoteTemplate } from './lib/templates'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { QuoteEditor } from './components/QuoteEditor'
import { PreviewPanel } from './components/PreviewPanel'
import { SettingsModal } from './components/SettingsModal'
import { TemplatesModal } from './components/TemplatesModal'
import { ServicesCalculator } from './components/ServicesCalculator'
import { AiQuoteModal } from './components/AiQuoteModal'
import { Modal } from './components/Modal'
import { LandingPage } from './components/LandingPage'
import { LoginPage } from './components/LoginPage'
import { supabase } from './lib/supabase'
import { Toast, type ToastMessage } from './components/Toast'
import { Paper } from './components/Paper'
import logo from './assets/logo_mg.png'
import type { AiQuoteData } from './lib/openrouter'

export default function App() {
  const [store, setStore] = useState<Store>(() => loadStore())
  const [activeId, setActiveId] = useState<string>(() => store.quotes[0]?.id ?? '')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [templatesOpen, setTemplatesOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [aiOpen, setAiOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit')
  const [stage, setStage] = useState<'landing' | 'auth' | 'app'>('landing')
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      if (data.session) {
        setAuthed(true)
        setStage('app')
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(Boolean(session))
      if (session) setStage('app')
      else setStage((current) => (current === 'app' ? 'auth' : current))
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])
  const [saving, setSaving] = useState(false)
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const toastTimer = useRef<number | null>(null)

  const activeQuote = useMemo(
    () => store.quotes.find((quote) => quote.id === activeId) ?? null,
    [store.quotes, activeId],
  )

  const notify = useCallback((message: string, tone: 'ok' | 'error' = 'ok') => {
    setToast({ id: Date.now(), message, tone })
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3400)
  }, [])

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  useEffect(() => {
    if (!sidebarOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [sidebarOpen])

  useEffect(() => {
    if (store.quotes.some((quote) => quote.id === activeId)) return
    setActiveId(store.quotes[0]?.id ?? '')
  }, [store.quotes, activeId])

  useEffect(() => {
    setSaving(true)
    const timer = window.setTimeout(() => {
      const ok = saveStore(store)
      setSaving(false)
      if (ok) setSavedAt(new Date())
    }, 450)
    return () => window.clearTimeout(timer)
  }, [store])

  useEffect(() => {
    const flush = () => saveStore(store)
    window.addEventListener('beforeunload', flush)
    return () => window.removeEventListener('beforeunload', flush)
  }, [store])

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault()
        saveStore(store)
        setSavedAt(new Date())
        notify('Orçamento salvo')
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [store, notify])

  const updateQuote = useCallback(
    (patch: Partial<Quote>) => {
      if (!activeId) return
      setStore((current) => ({
        ...current,
        quotes: current.quotes.map((quote) =>
          quote.id === activeId
            ? { ...quote, ...patch, updatedAt: new Date().toISOString() }
            : quote,
        ),
      }))
    },
    [activeId],
  )

  const handleNew = useCallback(() => {
    const quote = createQuote(store.quotes)
    setStore((current) => ({ ...current, quotes: [quote, ...current.quotes] }))
    setActiveId(quote.id)
    setSidebarOpen(false)
    setMobileView('edit')
    window.scrollTo({ top: 0, left: 0 })
  }, [store.quotes])

  const handleSelect = useCallback((id: string) => {
    setActiveId(id)
    setSidebarOpen(false)
    setMobileView('edit')
    window.scrollTo({ top: 0, left: 0 })
  }, [])

  const handleDuplicate = useCallback(() => {
    if (!activeQuote) return
    const now = new Date().toISOString()
    const copy: Quote = {
      ...activeQuote,
      id: uid(),
      number: nextQuoteNumber(store.quotes),
      createdAt: now,
      updatedAt: now,
      status: 'rascunho',
      steps: activeQuote.steps.map((step) => ({ ...step, id: uid() })),
    }
    setStore((current) => ({ ...current, quotes: [copy, ...current.quotes] }))
    setActiveId(copy.id)
    notify('Orçamento duplicado')
  }, [activeQuote, store.quotes, notify])

  const handleDelete = useCallback(() => {
    if (!activeQuote) return
    const remaining = store.quotes.filter((quote) => quote.id !== activeQuote.id)
    setStore((current) => ({ ...current, quotes: remaining }))
    setDeleteOpen(false)
    notify('Orçamento excluído')
  }, [activeQuote, store.quotes, notify])

  const handleApplyTemplate = useCallback(
    (template: QuoteTemplate) => {
      const steps = template.steps.map((step) => ({
        id: uid(),
        title: step.title,
        details: step.details,
      }))
      updateQuote({
        serviceType: template.serviceType,
        standards: template.standards,
        steps,
        exclusions: template.exclusions.join('\n'),
        ...(template.payment ? { payment: template.payment } : {}),
        ...(template.materialsMode ? { materialsMode: template.materialsMode } : {}),
        ...(template.deadline ? { deadline: template.deadline } : {}),
      })
      setTemplatesOpen(false)
      notify(`Modelo “${template.name}” aplicado`)
    },
    [updateQuote, notify],
  )

  const handleApplyAi = useCallback(
    (data: AiQuoteData) => {
      if (!activeQuote) return
      updateQuote({
        client: data.client?.trim() || activeQuote.client,
        serviceType: data.serviceType?.trim() || activeQuote.serviceType,
        standards: data.standards?.trim() ?? activeQuote.standards,
        steps: data.steps?.length
          ? data.steps.map((step) => ({
              id: uid(),
              title: step.title?.trim() || 'Etapa',
              details: step.details?.trim() ?? '',
            }))
          : activeQuote.steps,
        labor: data.labor ?? activeQuote.labor,
        materialsMode: data.materialsMode ?? activeQuote.materialsMode,
        materialsValue: data.materialsValue ?? activeQuote.materialsValue,
        payment: data.payment?.trim() ?? activeQuote.payment,
        exclusions: data.exclusions?.trim() ?? activeQuote.exclusions,
        deadline: data.deadline?.trim() ?? activeQuote.deadline,
        startCondition: data.startCondition?.trim() ?? activeQuote.startCondition,
        observations: data.observations?.trim() ?? activeQuote.observations,
        validity: data.validity?.trim() ?? activeQuote.validity,
      })
      setAiOpen(false)
      notify('Orçamento gerado pela IA aplicado')
    },
    [activeQuote, updateQuote, notify],
  )

  const handleSaveSettings = useCallback(
    (company: Company) => {
      setStore((current) => ({ ...current, settings: company }))
      setSettingsOpen(false)
      notify('Dados da empresa atualizados')
    },
    [notify],
  )

  const handleRestore = useCallback(
    (backup: Store) => {
      setStore(backup)
      setActiveId(backup.quotes[0]?.id ?? '')
      setSettingsOpen(false)
      notify('Backup restaurado')
    },
    [notify],
  )

  const handleDownload = useCallback(async () => {
    if (!activeQuote || busy) return
    setBusy(true)
    try {
      const { buildQuotePdf } = await import('./pdf/QuotePdf')
      const blob = await buildQuotePdf(activeQuote, store.settings)
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `Orcamento_${activeQuote.number}_${sanitizeFileName(
        activeQuote.client || 'cliente',
      )}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 5000)
      notify('PDF gerado com sucesso')
    } catch (error) {
      console.error(error)
      notify('Não foi possível gerar o PDF. Tente novamente.', 'error')
    } finally {
      setBusy(false)
    }
  }, [activeQuote, busy, store.settings, notify])

  const generateAndSharePdf = useCallback(
    async (quote: Quote) => {
      setBusy(true)
      try {
        const { buildQuotePdf } = await import('./pdf/QuotePdf')
        const blob = await buildQuotePdf(quote, store.settings)
        const file = new File(
          [blob],
          `Orcamento_${quote.number}_${sanitizeFileName(quote.client || 'cliente')}.pdf`,
          { type: 'application/pdf' },
        )
        const shareData: ShareData = {
          files: [file],
          title: `Orçamento ${quote.number}`,
          text: `Orçamento ${quote.number} - ${quote.client || 'cliente'}`,
        }
        const canShare = typeof navigator !== 'undefined' && navigator.canShare?.(shareData)
        if (canShare) {
          await navigator.share(shareData)
          notify('PDF compartilhado')
        } else {
          const text = [
            `*${store.settings.name || 'MG SERVIÇOS GERAIS'}*`,
            `Orçamento ${quote.number}`,
            quote.client.trim() ? `Cliente: ${quote.client.trim()}` : '',
            quote.serviceType.trim() ? `Serviço: ${quote.serviceType.trim()}` : '',
            `Valor total: ${brl(quoteTotal(quote))}`,
          ].filter(Boolean)
          window.open(`https://wa.me/?text=${encodeURIComponent(text.join('\n'))}`, '_blank')
          notify('Abrir WhatsApp para compartilhar')
        }
      } catch (error) {
        console.error(error)
        notify('Não foi possível compartilhar o PDF. Tente novamente.', 'error')
      } finally {
        setBusy(false)
      }
    },
    [store.settings, notify],
  )

  const handleSharePdf = useCallback(async () => {
    if (!activeQuote || busy) return
    await generateAndSharePdf(activeQuote)
  }, [activeQuote, busy, generateAndSharePdf])

  const handleShareAiPdf = useCallback(
    async (data: AiQuoteData) => {
      if (!activeQuote) return
      const patched: Quote = {
        ...activeQuote,
        client: data.client?.trim() || activeQuote.client,
        serviceType: data.serviceType?.trim() || activeQuote.serviceType,
        standards: data.standards?.trim() ?? activeQuote.standards,
        steps: data.steps?.length
          ? data.steps.map((step) => ({
              id: uid(),
              title: step.title?.trim() || 'Etapa',
              details: step.details?.trim() || '',
            }))
          : activeQuote.steps,
        labor: data.labor ?? activeQuote.labor,
        materialsMode: data.materialsMode ?? activeQuote.materialsMode,
        materialsValue: data.materialsValue ?? activeQuote.materialsValue,
        payment: data.payment?.trim() ?? activeQuote.payment,
        exclusions: data.exclusions?.trim() ?? activeQuote.exclusions,
        deadline: data.deadline?.trim() ?? activeQuote.deadline,
        startCondition: data.startCondition?.trim() ?? activeQuote.startCondition,
        observations: data.observations?.trim() ?? activeQuote.observations,
        validity: data.validity?.trim() ?? activeQuote.validity,
      }
      await generateAndSharePdf(patched)
    },
    [activeQuote, generateAndSharePdf],
  )

  const handleCopySummary = useCallback(async () => {
    if (!activeQuote) return
    const lines = [
      `*${store.settings.name || 'MG SERVIÇOS GERAIS'}*`,
      `Orçamento ${activeQuote.number}`,
      activeQuote.client.trim() ? `Cliente: ${activeQuote.client.trim()}` : '',
      activeQuote.serviceType.trim() ? `Serviço: ${activeQuote.serviceType.trim()}` : '',
      `Valor total: ${brl(quoteTotal(activeQuote))}`,
      activeQuote.validity.trim() ? `Validade: ${sentence(activeQuote.validity.trim())}` : '',
      activeQuote.deadline.trim() ? `Prazo: ${sentence(activeQuote.deadline.trim())}` : '',
    ].filter(Boolean)
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      notify('Resumo copiado')
    } catch {
      notify('Não foi possível copiar o resumo.', 'error')
    }
  }, [activeQuote, store.settings.name, notify])

  const handlePrint = useCallback(() => {
    window.print()
  }, [])

  const sidebar = (
    <Sidebar
      quotes={store.quotes}
      activeId={activeId}
      onSelect={handleSelect}
      onNew={handleNew}
      onOpenSettings={() => {
        setSettingsOpen(true)
        setSidebarOpen(false)
      }}
    />
  )

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut()
    setAuthed(false)
    setStage('landing')
  }, [])

  return (
    <>
      {stage === 'landing' && <LandingPage onStart={() => setStage('auth')} />}
      {stage === 'auth' && (
        <LoginPage
          onSuccess={() => {
            setAuthed(true)
            setStage('app')
          }}
        />
      )}
      {stage === 'app' && authed && (
        <>
          <div className="app-shell flex min-h-svh">
        <div className="hidden h-svh shrink-0 lg:sticky lg:top-0 lg:block">{sidebar}</div>

        {sidebarOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={() => setSidebarOpen(false)}
              className="absolute inset-0 cursor-default bg-navy-deep/55 backdrop-blur-sm"
            />
            <div
              className="relative h-full w-[286px] max-w-[86vw] shadow-float"
              style={{ animation: 'drawer-in 180ms ease-out' }}
            >
              <Sidebar
                quotes={store.quotes}
                activeId={activeId}
                onSelect={handleSelect}
                onNew={handleNew}
                onOpenSettings={() => {
                  setSettingsOpen(true)
                  setSidebarOpen(false)
                }}
                onClose={() => setSidebarOpen(false)}
              />
            </div>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          {activeQuote ? (
            <TopBar
              quote={activeQuote}
              saving={saving}
              savedAt={savedAt}
              busy={busy}
              onOpenSidebar={() => setSidebarOpen(true)}
              onStatusChange={(status) => updateQuote({ status })}
              onDownload={() => void handleDownload()}
              onPrint={handlePrint}
              onDuplicate={handleDuplicate}
              onCopySummary={() => void handleCopySummary()}
              onDelete={() => setDeleteOpen(true)}
              onOpenServices={() => setServicesOpen(true)}
              onOpenAi={() => setAiOpen(true)}
              onShare={handleSharePdf}
            />
          ) : (
            <header className="flex h-16 items-center gap-3 border-b border-line px-4">
              <button
                type="button"
                className="icon-btn lg:hidden"
                onClick={() => setSidebarOpen(true)}
                aria-label="Abrir lista de orçamentos"
              >
                <Menu size={19} />
              </button>
              <span className="font-display text-[14px] font-semibold uppercase tracking-[0.08em] text-navy">
                MG Serviços Gerais
              </span>
            </header>
          )}

          {activeQuote && (
            <div className="sticky top-16 z-30 border-b border-line bg-paper/95 px-3 py-2 backdrop-blur lg:hidden">
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#E9E4D8] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileView('edit')
                    window.scrollTo({ top: 0, left: 0 })
                  }}
                  className={cx(
                    'min-h-10 rounded-md py-2.5 text-[12px] font-semibold transition',
                    mobileView === 'edit'
                      ? 'bg-white text-navy shadow-sm'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileView('preview')
                    window.scrollTo({ top: 0, left: 0 })
                  }}
                  className={cx(
                    'min-h-10 rounded-md py-2.5 text-[12px] font-semibold transition',
                    mobileView === 'preview'
                      ? 'bg-white text-navy shadow-sm'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  Prévia do orçamento
                </button>
              </div>
            </div>
          )}

          {activeQuote ? (
            <main className="grid-noise flex-1">
              <div className="mx-auto grid w-full max-w-[1500px] items-start gap-6 px-3 py-4 sm:px-6 sm:py-5 lg:grid-cols-[minmax(0,1fr)_minmax(400px,0.88fr)] xl:grid-cols-[minmax(0,640px)_minmax(0,1fr)]">
                <div className={cx('min-w-0', mobileView === 'preview' && 'hidden lg:block')}>
                  <QuoteEditor
                    quote={activeQuote}
                    company={store.settings}
                    onChange={updateQuote}
                    onOpenSettings={() => setSettingsOpen(true)}
                    onOpenTemplates={() => setTemplatesOpen(true)}
                  />
                </div>
                <div className={cx('min-w-0', mobileView === 'edit' && 'hidden lg:block')}>
                  <PreviewPanel
                    quote={activeQuote}
                    company={store.settings}
                    onPrint={handlePrint}
                  />
                </div>
              </div>
            </main>
          ) : (
            <main className="grid-noise flex flex-1 items-center justify-center px-4 py-16">
              <div className="card w-full max-w-md px-6 py-8 text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-line bg-white p-1.5">
                  <img src={logo} alt="" className="h-full w-full object-contain" />
                </div>
                <h2 className="mt-4 font-display text-[24px] font-semibold uppercase tracking-[0.02em] text-navy">
                  Nenhum orçamento por aqui
                </h2>
                <p className="mx-auto mt-2 max-w-xs text-[12px] leading-relaxed text-muted">
                  Crie um novo orçamento para começar. Você pode usar um modelo pronto e editar
                  tudo depois.
                </p>
                <button type="button" className="btn btn-primary mx-auto mt-5" onClick={handleNew}>
                  <Plus size={16} />
                  Criar orçamento
                </button>
              </div>
            </main>
          )}

          {store.quotes.length === 0 && (
            <div className="border-t border-line bg-white/60 px-4 py-3 text-center text-[11px] text-muted">
              <FilePlus2 size={13} className="mr-1 inline" />
              Seus dados ficam salvos neste navegador. Faça backup em Dados da empresa.
            </div>
          )}
        </div>
      </div>

      <div className="print-root">
        {activeQuote && <Paper quote={activeQuote} company={store.settings} />}
      </div>

      <TemplatesModal
        open={templatesOpen}
        onClose={() => setTemplatesOpen(false)}
        onApply={handleApplyTemplate}
      />

      <ServicesCalculator
        open={servicesOpen}
        onClose={() => setServicesOpen(false)}
        onApply={(calc) => {
          if (!activeQuote) return
          const value = Math.round((calc.servicesSubtotal + calc.margin) * 100) / 100
          updateQuote({
            labor: value,
            materialsMode: calc.margin > 0 ? 'inclusos' : activeQuote.materialsMode,
            materialsValue: calc.margin > 0 ? 0 : activeQuote.materialsValue,
            steps: calc.lines
              .filter((line) => line.m2 > 0)
              .map((line) => ({
                id: uid(),
                title: line.label,
                details: `${line.m2} m² — ${brl(line.unitValue)}/m²`,
              })),
          })
          notify('Valores e serviços aplicados ao orçamento')
        }}
      />

      <AiQuoteModal
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        onApply={handleApplyAi}
        onSharePdf={handleShareAiPdf}
        context={activeQuote ?? undefined}
      />

      <SettingsModal
        open={settingsOpen}
        company={store.settings}
        quoteCount={store.quotes.length}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveSettings}
        onExport={() => downloadBackup(store)}
        onRestore={handleRestore}
      />

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Excluir orçamento"
        eyebrow="Ação permanente"
        maxWidth="max-w-md"
        footer={
          <div className="flex justify-end gap-2">
            <button type="button" className="btn btn-quiet" onClick={() => setDeleteOpen(false)}>
              Cancelar
            </button>
            <button type="button" className="btn btn-danger" onClick={handleDelete}>
              Excluir orçamento
            </button>
          </div>
        }
      >
        {activeQuote && (
          <div>
            <p className="text-[12.5px] leading-relaxed text-ink">
              Você está prestes a excluir o orçamento{' '}
              <strong className="font-semibold">{activeQuote.number}</strong>
              {activeQuote.client.trim() ? (
                <>
                  {' '}
                  de <strong className="font-semibold">{activeQuote.client.trim()}</strong>
                </>
              ) : null}
              .
            </p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-muted">
              Esta ação não pode ser desfeita. Se quiser manter uma cópia, duplique o orçamento
              antes de excluir.
            </p>
            <div className="mt-4 flex items-center justify-between rounded-lg border border-line-soft bg-[#FBFAF6] px-3 py-2.5">
              <span className="text-[11px] text-muted">Valor total</span>
              <span className="font-display text-[15px] font-semibold text-navy">
                {brl(quoteTotal(activeQuote))}
              </span>
            </div>
          </div>
        )}
      </Modal>

        <button
          type="button"
          onClick={() => void handleLogout()}
          className="fixed bottom-4 left-4 z-50 btn btn-outline shadow-float"
          aria-label="Sair"
        >
          Sair
        </button>

        <Toast toast={toast} />
        </>
      )}
    </>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { Calculator } from 'lucide-react'
import { Modal } from './Modal'
import { getCityByName, SERVICE_DEFS, calculateServices, type ServiceCalcResult, type ServiceKey } from '../lib/services'
import { salvarCalculadoraServico, type CalculadoraServicoRow } from '../lib/supabase'
import { brl } from '../lib/format'

const DRAFT_KEY = 'mg-servicos.calculadora.v1'

const EMPTY_M2 = (): Record<ServiceKey, number> => ({
  porcelanato: 0,
  conjunto: 0,
  reboco: 0,
  reboco_remocao: 0,
  pintura: 0,
  massa_corrida: 0,
  forra_drywall: 0,
  laje: 0,
  baldrame_alvenaria: 0,
  textura: 0,
})

const loadDraft = (): {
  city: string
  m2: Record<ServiceKey, number>
  height: boolean
  materialsOnUs: boolean
} => {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY)
    if (!raw) {
      return { city: 'São Paulo', m2: EMPTY_M2(), height: false, materialsOnUs: false }
    }
    const parsed = JSON.parse(raw) as Partial<{
      city: string
      m2: Record<ServiceKey, number>
      height: boolean
      materialsOnUs: boolean
    }>
    return {
      city: parsed.city || 'São Paulo',
      m2: { ...EMPTY_M2(), ...(parsed.m2 ?? {}) },
      height: !!parsed.height,
      materialsOnUs: !!parsed.materialsOnUs,
    }
  } catch {
    return { city: 'São Paulo', m2: EMPTY_M2(), height: false, materialsOnUs: false }
  }
}

export function ServicesCalculator({
  open,
  onClose,
  onApply,
}: {
  open: boolean
  onClose: () => void
  onApply: (calc: ServiceCalcResult) => void
}) {
  const [initial] = useState(loadDraft)
  const [city, setCity] = useState(initial.city)
  const [m2, setM2] = useState<Record<ServiceKey, number>>(initial.m2)
  const [height, setHeight] = useState(initial.height)
  const [materialsOnUs, setMaterialsOnUs] = useState(initial.materialsOnUs)

  const result = useMemo(
    () =>
      calculateServices(
        SERVICE_DEFS.map((def) => ({
          key: def.key,
          m2: m2[def.key] ?? 0,
          height: def.key === 'reboco_remocao' ? height : false,
        })),
        city,
        materialsOnUs ? 30 : 0,
      ),
    [city, m2, height, materialsOnUs],
  )

  useEffect(() => {
    const hasValues = SERVICE_DEFS.some((def) => (m2[def.key] ?? 0) > 0) || height || materialsOnUs
    if (!hasValues) return

    const cityInfo = getCityByName(city)
    const payload: CalculadoraServicoRow = {
      city,
      state: cityInfo.state,
      region: cityInfo.region,
      porcelanato_m2: m2.porcelanato ?? 0,
      conjunto_m2: m2.conjunto ?? 0,
      reboco_m2: m2.reboco ?? 0,
      reboco_remocao_m2: m2.reboco_remocao ?? 0,
      pintura_m2: m2.pintura ?? 0,
      massa_corrida_m2: m2.massa_corrida ?? 0,
      forra_drywall_m2: m2.forra_drywall ?? 0,
      laje_m2: m2.laje ?? 0,
      baldrame_alvenaria_m2: m2.baldrame_alvenaria ?? 0,
      textura_m2: m2.textura ?? 0,
      height,
      materials_on_us: materialsOnUs,
      services_subtotal: result.servicesSubtotal,
      margin: result.margin,
      total: result.total,
    }

    // Autosave best-effort: se o usuário estiver sem sessão ou a rede falhar,
    // não deve quebrar o cálculo local.
    void salvarCalculadoraServico(payload).catch((error: unknown) => {
      console.warn('Não foi possível salvar a calculadora no Supabase:', error)
    })
  }, [city, m2, height, materialsOnUs, result])

  const updateM2 = (key: ServiceKey, value: number) => {
    setM2((current) => ({ ...current, [key]: Number.isFinite(value) ? value : 0 }))
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Calculadora de serviços"
      eyebrow="Precificação por metro quadrado"
      maxWidth="max-w-2xl"
      footer={
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] leading-relaxed text-muted">
            Preços base com ajuste regional por cidade.
          </p>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline h-11 px-3" onClick={onClose}>
              Fechar
            </button>
            <button
              type="button"
              className="btn btn-primary h-11 px-3"
              onClick={() => onApply(result)}
            >
              <Calculator size={15} />
              Aplicar no orçamento
            </button>
          </div>
        </div>
      }
    >
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="services-city">
            Cidade / região
          </label>
          <input
            id="services-city"
            className="input"
            list="services-cities"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Ex.: São Paulo"
          />
          <datalist id="services-cities">
            {['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Brasília', 'Salvador', 'Curitiba'].map(
              (item) => (
                <option key={item} value={item} />
              ),
            )}
          </datalist>
        </div>
        <div className="flex items-end">
          <label className="flex min-h-11 items-start gap-2.5 rounded-xl border border-line-soft bg-[#FBFAF6] px-3 py-2.5">
            <input
              type="checkbox"
              checked={materialsOnUs}
              onChange={(event) => setMaterialsOnUs(event.target.checked)}
              className="mt-0.5 size-5 accent-orange"
            />
            <span className="text-[12px] leading-relaxed text-ink">
              Material por conta da empresa (aplica margem de serviço)
            </span>
          </label>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {SERVICE_DEFS.map((def) => (
          <div
            key={def.key}
            className="grid grid-cols-[minmax(0,1fr)_96px_150px] items-center gap-2.5 rounded-xl border border-line-soft bg-[#FBFAF6] px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-ink">{def.label}</p>
              <p className="mt-0.5 text-[10.5px] text-muted">Unidade: {def.unit}</p>
            </div>
            <div>
              <label className="sr-only" htmlFor={`services-${def.key}`}>
                {def.label}
              </label>
              <input
                id={`services-${def.key}`}
                type="number"
                min={0}
                step={1}
                inputMode="decimal"
                className="input h-9 px-3 text-right font-medium tabular-nums"
                value={m2[def.key] ?? 0}
                onChange={(event) => updateM2(def.key, Number(event.target.value))}
              />
            </div>
            <div className="text-right">
              <p className="font-display text-[13px] font-semibold tabular-nums text-teal">
                {brl((def.base * (def.contraPiso && def.key === 'reboco_remocao' && height ? def.contraPisoFactor ?? 1 : 1)) * (result.city.multiplier || 1))}
              </p>
              <p className="mt-0.5 font-display text-[13px] font-semibold tabular-nums text-navy">
                {brl(((def.base * (def.contraPiso && def.key === 'reboco_remocao' && height ? def.contraPisoFactor ?? 1 : 1)) * (result.city.multiplier || 1)) * (m2[def.key] ?? 0))}
              </p>
            </div>
          </div>
        ))}
      </div>

      {SERVICE_DEFS.some((def) => def.key === 'reboco_remocao') && (
        <label className="mt-3 flex min-h-11 items-center gap-2.5 rounded-xl border border-line-soft bg-[#FBFAF6] px-3 py-2.5">
          <input
            type="checkbox"
            checked={height}
            onChange={(event) => setHeight(event.target.checked)}
            className="mt-0.5 size-5 accent-orange"
          />
          <span className="text-[12px] leading-relaxed text-ink">Cotação com altura (contra piso)</span>
        </label>
      )}

      <div className="mt-5 rounded-xl bg-navy px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-white/55">
            Serviços (por cidade)
          </p>
          <p className="font-display text-[20px] font-semibold tabular-nums text-white">
            {brl(result.servicesSubtotal)}
          </p>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <p className="text-[11px] text-white/45">Margem de serviço {materialsOnUs ? `(incl. material por conta nossa) ${result.margin > 0 ? brl(result.margin) : ''}` : ''}</p>
          <p className="font-display text-[18px] font-semibold tabular-nums text-white">
            {brl(result.total)}
          </p>
        </div>
      </div>
    </Modal>
  )
}

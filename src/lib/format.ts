import type { MaterialsMode, Quote } from '../types'

export const MATERIALS_LABEL: Record<MaterialsMode, string> = {
  cliente: 'Fornecidos pelo cliente',
  inclusos: 'Inclusos no orçamento',
  a_parte: 'Discriminados à parte',
  nao_aplica: 'Não se aplica',
}

export function materialsCounted(mode: MaterialsMode) {
  return mode === 'inclusos' || mode === 'a_parte'
}

export function quoteTotal(quote: Quote) {
  const materials = materialsCounted(quote.materialsMode) ? quote.materialsValue : 0
  return (quote.labor || 0) + materials
}

export const brl = (value: number) =>
  (Number.isFinite(value) ? value : 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

export const moneyInput = (value: number) =>
  (Number.isFinite(value) && value > 0 ? value : 0).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

/** Aceita "1500", "1.500,00", "1500.50" e "R$ 1.500" sem perder centavos. */
export function parseMoney(raw: string): number {
  let text = String(raw ?? '').replace(/[^\d.,-]/g, '').trim()
  if (!text) return 0
  const negative = text.startsWith('-')
  text = text.replace(/-/g, '')

  if (text.includes(',')) {
    text = text.replace(/\./g, '').replace(',', '.')
  } else if (text.includes('.')) {
    const parts = text.split('.')
    const last = parts[parts.length - 1]
    if (parts.length > 2 || last.length === 3) text = parts.join('')
  }

  const parsed = Number(text)
  if (!Number.isFinite(parsed)) return 0
  return negative ? -parsed : parsed
}

export function formatDateBR(iso: string) {
  if (!iso) return '—'
  const date = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('pt-BR')
}

export function todayISO() {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10)
}

export function splitLines(text: string): string[] {
  return String(text ?? '')
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*(?:[-–—•*]|\d+[.)])\s*/, '').trim())
    .filter(Boolean)
}

export function sentence(text: string) {
  const value = String(text ?? '').trim()
  if (!value) return ''
  return /[.!?]$/.test(value) ? value : `${value}.`
}

export function relativeDate(iso: string) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const diff = Date.now() - date.getTime()
  const day = 86_400_000
  if (diff < 60_000) return 'agora'
  if (diff < 3_600_000) return `há ${Math.floor(diff / 60_000)} min`
  if (diff < day) return `há ${Math.floor(diff / 3_600_000)} h`
  if (diff < 2 * day) return 'ontem'
  if (diff < 7 * day) return `há ${Math.floor(diff / day)} dias`
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

export function sanitizeFileName(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 90)
}

export function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ')
}

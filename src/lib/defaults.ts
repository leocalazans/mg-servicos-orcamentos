import type { Company, Quote, Store } from '../types'
import { todayISO } from './format'

export const DEFAULT_COMPANY: Company = {
  name: 'MG SERVIÇOS GERAIS',
  tagline: 'CIVIL | ELÉTRICA | HIDRÁULICA',
  responsible: 'Moises Rodrigues Gomes',
  phone: '11 93295-3101',
  email: 'gomesmoises87@gmail.com',
}

export const DEFAULT_PAYMENT =
  '50% na aprovação do orçamento e 50% na conclusão dos serviços.'

export const DEFAULT_START_CONDITION = 'após a aprovação do orçamento e a liberação do local'

export const DEFAULT_EXCLUSIONS = [
  'Materiais e equipamentos não descritos neste orçamento',
  'Serviços adicionais não previstos, que dependerão de novo orçamento e aprovação',
].join('\n')

export const DEFAULT_OBSERVATIONS = [
  'O prazo considera a disponibilidade dos materiais, o acesso ao local e as condições adequadas para execução.',
  'Alterações de escopo ou serviços extras serão avaliados e orçados separadamente, mediante aprovação do cliente.',
  'Os serviços serão executados seguindo as boas práticas técnicas e as normas aplicáveis ao tipo de intervenção.',
].join('\n')

export const uid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

export function nextQuoteNumber(quotes: Quote[]) {
  const year = new Date().getFullYear()
  const prefix = `ORC-${year}-`
  const used = quotes
    .map((quote) => quote.number)
    .filter((number) => number.startsWith(prefix))
    .map((number) => Number(number.slice(prefix.length)))
    .filter((number) => Number.isFinite(number))
  const next = used.length ? Math.max(...used) + 1 : 1
  return `${prefix}${String(next).padStart(3, '0')}`
}

export function emptyStep(title = '') {
  return { id: uid(), title, details: '' }
}

export function createQuote(quotes: Quote[], overrides: Partial<Quote> = {}): Quote {
  const now = new Date().toISOString()
  return {
    id: uid(),
    number: nextQuoteNumber(quotes),
    createdAt: now,
    updatedAt: now,
    status: 'rascunho',
    client: '',
    location: '',
    date: todayISO(),
    serviceType: '',
    standards: '',
    steps: [emptyStep()],
    labor: 0,
    materialsMode: 'cliente',
    materialsValue: 0,
    payment: DEFAULT_PAYMENT,
    exclusions: DEFAULT_EXCLUSIONS,
    deadline: '',
    startCondition: DEFAULT_START_CONDITION,
    observations: DEFAULT_OBSERVATIONS,
    validity: '15 dias',
    ...overrides,
  }
}

export function seedStore(): Store {
  return {
    version: 1,
    quotes: [createQuote([])],
    settings: { ...DEFAULT_COMPANY },
  }
}

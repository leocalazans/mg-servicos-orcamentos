export type QuoteStatus = 'rascunho' | 'enviado' | 'aprovado' | 'recusado'

export type MaterialsMode = 'cliente' | 'inclusos' | 'a_parte' | 'nao_aplica'

export interface ServiceStep {
  id: string
  title: string
  details: string
}

export interface Quote {
  id: string
  number: string
  createdAt: string
  updatedAt: string
  status: QuoteStatus
  client: string
  location: string
  date: string
  serviceType: string
  standards: string
  steps: ServiceStep[]
  labor: number
  materialsMode: MaterialsMode
  materialsValue: number
  payment: string
  exclusions: string
  deadline: string
  startCondition: string
  observations: string
  validity: string
}

export interface Company {
  name: string
  tagline: string
  responsible: string
  phone: string
  email: string
}

export interface Store {
  version: 1
  quotes: Quote[]
  settings: Company
}

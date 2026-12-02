export type ServiceKey =
  | 'porcelanato'
  | 'conjunto'
  | 'reboco'
  | 'reboco_remocao'
  | 'pintura'
  | 'massa_corrida'
  | 'forra_drywall'
  | 'laje'
  | 'baldrame_alvenaria'
  | 'textura'

export interface ServiceDef {
  key: ServiceKey
  label: string
  unit: string
  base: number
  contraPiso?: boolean
  contraPisoFactor?: number
}

export const SERVICE_DEFS: ServiceDef[] = [
  { key: 'porcelanato', label: 'Porcelanato', unit: 'm²', base: 60 },
  { key: 'conjunto', label: 'Conjunto', unit: 'm²', base: 45 },
  { key: 'reboco', label: 'Reboco', unit: 'm²', base: 8 },
  {
    key: 'reboco_remocao',
    label: 'Remoção de reboco e contra piso',
    unit: 'm²',
    base: 4,
    contraPiso: true,
    contraPisoFactor: 1.25,
  },
  { key: 'pintura', label: 'Pintura', unit: 'm²', base: 8 },
  { key: 'massa_corrida', label: 'Massa corrida', unit: 'm²', base: 5 },
  { key: 'forra_drywall', label: 'Forra de drywall', unit: 'm²', base: 35 },
  { key: 'laje', label: 'Laje (infraestrutura)', unit: 'm²', base: 45 },
  { key: 'baldrame_alvenaria', label: 'Baldrame e alvenaria', unit: 'm²', base: 70 },
  { key: 'textura', label: 'Textura', unit: 'm²', base: 25 },
]

export interface CityPrice {
  city: string
  state: string
  region: string
  multiplier: number
}

export const CITY_PRICES: CityPrice[] = [
  { city: 'São Paulo', state: 'SP', region: 'Sudeste', multiplier: 1 },
  { city: 'Rio de Janeiro', state: 'RJ', region: 'Sudeste', multiplier: 1.12 },
  { city: 'Belo Horizonte', state: 'MG', region: 'Sudeste', multiplier: 1.05 },
  { city: 'Brasília', state: 'DF', region: 'Centro-Oeste', multiplier: 0.95 },
  { city: 'Salvador', state: 'BA', region: 'Nordeste', multiplier: 0.88 },
  { city: 'Curitiba', state: 'PR', region: 'Sul', multiplier: 0.92 },
]

export interface ServiceCalcInput {
  key: ServiceKey
  m2: number
  height?: boolean
}

export interface ServiceCalcLine {
  key: ServiceKey
  label: string
  unit: string
  m2: number
  base: number
  height: boolean
  unitValue: number
  value: number
}

export interface ServiceCalcResult {
  city: CityPrice
  lines: ServiceCalcLine[]
  servicesSubtotal: number
  margin: number
  total: number
}

export function getCityByName(name: string): CityPrice {
  const normalized = name.trim().toLowerCase()
  const found = CITY_PRICES.find((city) => city.city.toLowerCase() === normalized)
  return found ?? CITY_PRICES[0]
}

export function calculateServices(
  inputs: ServiceCalcInput[],
  cityName: string,
  marginPercent = 0,
): ServiceCalcResult {
  const city = getCityByName(cityName)
  const lines: ServiceCalcLine[] = []

  for (const input of inputs) {
    const def = SERVICE_DEFS.find((service) => service.key === input.key)
    if (!def) continue

    const m2 = Math.max(0, input.m2 || 0)
    const unitValue = def.base * (def.contraPiso && input.height ? (def.contraPisoFactor ?? 1) : 1)
    const value = unitValue * m2 * (city.multiplier || 1)

    lines.push({
      key: def.key,
      label: def.label,
      unit: def.unit,
      m2,
      base: unitValue,
      height: !!input.height,
      unitValue,
      value,
    })
  }

  const servicesSubtotal = lines.reduce((total, line) => total + line.value, 0)
  const margin = servicesSubtotal * ((marginPercent || 0) / 100)
  const total = servicesSubtotal + margin

  return {
    city,
    lines,
    servicesSubtotal,
    margin,
    total,
  }
}

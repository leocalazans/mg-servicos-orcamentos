import type { Store } from '../types'
import { seedStore } from './defaults'

const STORAGE_KEY = 'mg-servicos.orcamentos.v1'

function isStore(value: unknown): value is Store {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Partial<Store>
  return (
    candidate.version === 1 &&
    Array.isArray(candidate.quotes) &&
    !!candidate.settings &&
    typeof candidate.settings === 'object'
  )
}

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return seedStore()
    const parsed: unknown = JSON.parse(raw)
    if (!isStore(parsed)) return seedStore()
    return parsed
  } catch {
    return seedStore()
  }
}

export function saveStore(store: Store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    return true
  } catch {
    return false
  }
}

export function downloadBackup(store: Store) {
  const blob = new Blob([JSON.stringify(store, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  const stamp = new Date().toISOString().slice(0, 10)
  anchor.href = url
  anchor.download = `backup-orcamentos-mg-${stamp}.json`
  anchor.click()
  URL.revokeObjectURL(url)
}

export function parseBackup(raw: string): Store | null {
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!isStore(parsed)) return null
    return parsed
  } catch {
    return null
  }
}

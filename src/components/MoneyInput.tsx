import { useEffect, useState } from 'react'
import { moneyInput, parseMoney } from '../lib/format'

interface MoneyInputProps {
  id?: string
  value: number
  onChange: (value: number) => void
  placeholder?: string
}

export function MoneyInput({ id, value, onChange, placeholder = '0,00' }: MoneyInputProps) {
  const [focused, setFocused] = useState(false)
  const [text, setText] = useState(() => (value ? moneyInput(value) : ''))

  useEffect(() => {
    if (!focused) setText(value ? moneyInput(value) : '')
  }, [value, focused])

  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-muted-soft">
        R$
      </span>
      <input
        id={id}
        className="input pl-9 font-medium tabular-nums"
        inputMode="decimal"
        autoComplete="off"
        placeholder={placeholder}
        value={text}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false)
          const parsed = parseMoney(text)
          onChange(parsed)
          setText(parsed ? moneyInput(parsed) : '')
        }}
        onChange={(event) => {
          setText(event.target.value)
          onChange(parseMoney(event.target.value))
        }}
      />
    </div>
  )
}

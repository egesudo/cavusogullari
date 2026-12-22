import { useId, useRef } from 'react'
import { slideFrom, useOnChange } from '../lib/effects'

interface Props<T extends string | number> {
  legend: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  /** Adımlı formda soru numarası ("01"), ekran okuyucuya okunmaz */
  step?: string
  /** Geniş ekranda eşit sütunlar: tek seçenek alt satırda yalnız kalmasın */
  columns?: 3
}

/** Gramaj/boy seçici. Gerçek radyo düğmeleri: ok tuşları ve ekran okuyucu kendiliğinden çalışır. */
export default function ChipGroup<T extends string | number>({ legend, options, value, onChange, step, columns }: Props<T>) {
  const name = useId()
  const pills = useRef(new Map<T, HTMLSpanElement>())
  useOnChange(value, (before) => {
    const from = pills.current.get(before)
    const to = pills.current.get(value)
    if (from && to) slideFrom(to, from.getBoundingClientRect())
  })
  return (
    <fieldset>
      <legend className="mb-3 flex items-baseline gap-3 text-sm font-semibold">
        {step && <span aria-hidden className="font-serif text-base font-zarif text-granit-700">{step}</span>}
        {legend}
      </legend>
      <div className={`flex flex-wrap gap-2 ${columns ? 'sm:grid sm:grid-cols-3' : ''}`}>
        {options.map((o) => (
          <label
            key={o.value}
            className="relative inline-flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-granit-700 bg-white px-5 font-medium whitespace-nowrap transition-colors duration-(--dur-fast) has-checked:border-granit-900 has-checked:bg-granit-900 has-checked:text-white has-checked:[transition:color_150ms,border-color_150ms,background-color_0s_400ms] has-focus-visible:shadow-[0_0_0_6px_var(--beyaz)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-karamel-500"
          >
            <input
              type="radio"
              name={name}
              checked={o.value === value}
              onChange={() => onChange(o.value)}
              className="peer absolute inset-0 cursor-pointer opacity-0"
            />
            <span
              ref={(el) => {
                if (el) pills.current.set(o.value, el)
                return () => void pills.current.delete(o.value)
              }}
              aria-hidden
              className="absolute -inset-px origin-left rounded-full bg-granit-900 opacity-0 peer-checked:opacity-100"
            />
            <span className="relative">{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

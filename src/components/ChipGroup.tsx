import { useId } from 'react'

interface Props<T extends string | number> {
  legend: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

/** Gramaj/boy seçici. Gerçek radyo düğmeleri: ok tuşları ve ekran okuyucu kendiliğinden çalışır. */
export default function ChipGroup<T extends string | number>({ legend, options, value, onChange }: Props<T>) {
  const name = useId()
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="relative inline-flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border-2 border-granit-700 bg-white px-4 font-semibold whitespace-nowrap transition-colors duration-(--dur-fast) has-checked:border-granit-900 has-checked:bg-granit-900 has-checked:text-white has-focus-visible:shadow-[0_0_0_6px_#fff] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-karamel-500"
          >
            <input
              type="radio"
              name={name}
              checked={o.value === value}
              onChange={() => onChange(o.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

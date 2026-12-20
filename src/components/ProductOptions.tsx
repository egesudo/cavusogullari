import type { Product } from '../data/types'
import { formatGrams, type Selection } from '../lib/pricing'
import ChipGroup from './ChipGroup'

interface Props {
  product: Product
  selection: Selection
  onChange: (selection: Selection) => void
}

/** Gramaj veya boy seçici. Adetle satılan üründe bir şey göstermez. */
export default function ProductOptions({ product: { pricing }, selection, onChange }: Props) {
  switch (pricing.type) {
    case 'gram':
      return (
        <ChipGroup
          legend="Gramaj"
          options={pricing.grams.map((g) => ({ value: g, label: formatGrams(g) }))}
          value={selection.grams!}
          onChange={(grams) => onChange({ ...selection, grams })}
        />
      )
    case 'boy':
      return (
        <ChipGroup
          legend="Kaç kişilik?"
          options={pricing.sizes.map((s) => ({ value: s.label, label: s.label.replace(' kişilik', '') }))}
          value={selection.size!}
          onChange={(size) => onChange({ ...selection, size })}
        />
      )
    case 'adet':
      return null
  }
}

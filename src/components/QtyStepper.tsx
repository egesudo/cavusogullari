import { MAX_QTY } from '../lib/cart'
import Icon from './Icon'

const stepClass =
  'inline-flex size-12 cursor-pointer touch-manipulation items-center justify-center rounded-full border-2 border-kakao-700 text-kakao-700 hover:bg-krema-100 disabled:cursor-default disabled:opacity-40'

interface Props {
  qty: number
  onChange: (qty: number) => void
  /** Düğmelerin hangi ürüne ait olduğunu ekran okuyucuya söyler */
  label?: string
}

export default function QtyStepper({ qty, onChange, label }: Props) {
  const suffix = label ? `: ${label}` : ''
  return (
    <div className="flex items-center gap-1">
      <button type="button" aria-label={`Azalt${suffix}`} disabled={qty <= 1} onClick={() => onChange(qty - 1)} className={stepClass}><Icon name="eksi" /></button>
      <output className="w-10 text-center text-xl font-semibold">{qty}</output>
      <button type="button" aria-label={`Artır${suffix}`} disabled={qty >= MAX_QTY} onClick={() => onChange(qty + 1)} className={stepClass}><Icon name="arti" /></button>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { addToCart, type Line } from '../lib/cart'
import { flyToCart, pop, useOnChange } from '../lib/effects'
import { LIMITS } from '../lib/whatsapp'
import Button from './Button'
import Icon from './Icon'

interface Props {
  line: Line
  name: string
  onAdded?: () => void
}

/** "Sepete ekle" düğmesi: sonucu kendi üzerinde gösterir, sepeti kendiliğinden açmaz. */
export default function AddButton({ line, name, onAdded }: Props) {
  const [result, setResult] = useState<'eklendi' | 'dolu' | null>(null)

  useEffect(() => {
    if (result !== 'eklendi') return
    const timer = setTimeout(() => setResult(null), 2000)
    return () => clearTimeout(timer)
  }, [result])

  const icon = useRef<HTMLSpanElement>(null)
  useOnChange(result, () => pop(icon.current))

  return (
    <div className="w-full">
      <Button
        className="w-full"
        icon={<span ref={icon} className="inline-flex"><Icon name={result === 'eklendi' ? 'onay' : 'sepet'} /></span>}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          if (!addToCart(line)) return setResult('dolu')
          setResult('eklendi')
          onAdded?.()
          flyToCart(rect)
        }}
      >
        {result === 'eklendi' ? 'Sepete eklendi' : 'Sepete ekle'}
        <span className="sr-only">: {name}</span>
      </Button>
      {result === 'dolu' && <p className="mt-2 text-sm font-semibold text-kirmizi-600">Sepet dolu: en fazla {LIMITS.items} kalem eklenebilir.</p>}
    </div>
  )
}

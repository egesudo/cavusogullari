import { useEffect, useRef, type ReactNode } from 'react'
import Icon from './Icon'

interface Props {
  /** WhatsApp açılmadıysa yeniden açan bağlantı */
  again: string
  /** Altta duran düğmeler (sepette: siparişe dön, sepeti boşalt) */
  children?: ReactNode
  className?: string
}

/**
 * WhatsApp yeni sekmede açılınca sitede kalan sıcak teşekkür (kullanıcı kararı, 22 Aralık 2026).
 * Cevap süresi sözü verilmez: işletme teyit etmedi.
 */
export default function ThankYou({ again, children, className = '' }: Props) {
  const heading = useRef<HTMLParagraphElement>(null)
  // Tıklanan düğme ekrandan kalktığı için odak teşekküre geçer, ekran okuyucu okur
  useEffect(() => heading.current?.focus({ preventScroll: true }), [])
  return (
    <div className={`tesekkur text-center ${className}`}>
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-mermer-100 text-yesil-700">
        <Icon name="gulenYuz" className="size-8" draw />
      </span>
      <p ref={heading} tabIndex={-1} className="mt-5 font-serif text-2xl leading-snug font-zarif text-balance focus-visible:shadow-none focus-visible:outline-none">
        Bizi tercih ettiğiniz için teşekkürler, afiyet olsun!
      </p>
      <output className="mx-auto mt-3 block max-w-sm">WhatsApp yeni sekmede açıldı. Mesajı gönderdiğinizde siparişiniz bize ulaşır.</output>
      <a href={again} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
        WhatsApp açılmadıysa yeniden açın <Icon name="disari" className="size-5" />
      </a>
      {children}
    </div>
  )
}

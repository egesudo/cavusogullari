import { business } from '../data'
import { hoursText, useIsOpen } from '../lib/open-status'

/** Hazır HTML'de yalnızca saatler; tarayıcıda açık/kapalı bilgisi eklenir. */
export default function OpenStatus({ className = '' }: { className?: string }) {
  const open = useIsOpen()
  if (open === null) return <span className={className}>{hoursText}</span>
  return (
    <span className={className}>
      <strong className="font-semibold">{open ? 'Şu an açığız' : 'Şu an kapalıyız'}</strong>
      {open ? `, ${business.hours.opens}–${business.hours.closes}` : `, açılış ${business.hours.opens}`}
    </span>
  )
}

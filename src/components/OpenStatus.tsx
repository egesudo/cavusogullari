import { business } from '../data'
import { hoursOf, useIsOpen } from '../lib/open-status'

/** Hazır HTML'de yalnızca saatler; tarayıcıda açık/kapalı bilgisi eklenir. */
export default function OpenStatus({ hours = business.hours, className = '' }: { hours?: typeof business.hours; className?: string }) {
  const open = useIsOpen(hours)
  if (open === null) return <span className={className}>{hoursOf(hours)}</span>
  return (
    <span className={className}>
      <strong className="font-semibold">{open ? 'Şu an açığız' : 'Şu an kapalıyız'}</strong>
      {open ? `, ${hours.opens}–${hours.closes}` : `, açılış ${hours.opens}`}
    </span>
  )
}

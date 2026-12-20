import { useEffect, useState } from 'react'
import { business } from '../data'

const istanbul = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Istanbul',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))

/** 00:00 kapanış gün sonu (24:00) sayılır. */
export function isOpenTime(time: string, opens: string, closes: string) {
  const t = minutes(time)
  return t >= minutes(opens) && t < (minutes(closes) || 24 * 60)
}

/** Saat dilimi ziyaretçiden bağımsızdır. */
export const isOpenAt = (now: Date, opens: string, closes: string) => isOpenTime(istanbul.format(now), opens, closes)

/** Hazır HTML'de null (nötr metin), tarayıcıda açık/kapalı. */
export function useIsOpen() {
  const [open, setOpen] = useState<boolean | null>(null)
  useEffect(() => {
    const update = () => setOpen(isOpenAt(new Date(), business.hours.opens, business.hours.closes))
    update()
    const timer = setInterval(update, 30_000)
    return () => clearInterval(timer)
  }, [])
  return open
}

export const hoursText = `${business.hours.label} ${business.hours.opens}–${business.hours.closes}`

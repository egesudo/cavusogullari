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
export function useIsOpen({ opens, closes } = business.hours) {
  const [open, setOpen] = useState<boolean | null>(null)
  useEffect(() => {
    const update = () => setOpen(isOpenAt(new Date(), opens, closes))
    update()
    const timer = setInterval(update, 30_000)
    return () => clearInterval(timer)
  }, [opens, closes])
  return open
}

/**
 * "Bizde bir gün" adımı: 0 yalnızca Meydan açık, 1 öğlene kadar, 2 kapanışa kadar, 3 gece.
 * Sıra DayTimeline.tsx ile aynıdır.
 */
export function dayStep(time: string) {
  const { opens, closes } = business.hours
  if (isOpenTime(time, opens, closes)) return time < '12:00' ? 1 : 2
  return isOpenTime(time, business.branches[0].hours.opens, opens) ? 0 : 3
}

/** Hazır HTML'de null, tarayıcıda İstanbul saatine göre adım */
export function useDayStep() {
  const [step, setStep] = useState<number | null>(null)
  useEffect(() => {
    const update = () => setStep(dayStep(istanbul.format(new Date())))
    update()
    const timer = setInterval(update, 30_000)
    return () => clearInterval(timer)
  }, [])
  return step
}

export const hoursOf = ({ label, opens, closes } = business.hours) => `${label} ${opens}–${closes}`
export const hoursText = hoursOf()

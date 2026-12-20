import { business } from '../data'
import { isOpenTime } from './open-status'

const istanbul = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Istanbul', dateStyle: 'short', timeStyle: 'short' })
/** ["2026-12-24", "15:00"], ziyaretçinin saat diliminden bağımsız */
const nowParts = (now: Date) => istanbul.format(now).split(' ')
export const today = (now = new Date()) => nowParts(now)[0]

/** Teslim günü ve saatindeki hata. İkisi de boş bırakılabilir. */
export function pickupError(date: string, time: string, now = new Date()): { field: 'date' | 'time'; text: string } | null {
  const [day, hour] = nowParts(now)
  const { opens, closes } = business.hours
  if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < day)) return { field: 'date', text: 'Bugün veya ileri bir tarih seçin.' }
  if (time && !date) return { field: 'date', text: 'Saat için tarihi de seçin.' }
  if (time && !isOpenTime(time, opens, closes)) return { field: 'time', text: `${opens}–${closes} arasında bir saat seçin.` }
  if (time && date === day && time <= hour) return { field: 'time', text: 'Bu saat geçti, daha ileri bir saat seçin.' }
  return null
}

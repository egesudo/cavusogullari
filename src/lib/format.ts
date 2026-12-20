const monthYear = new Intl.DateTimeFormat('tr-TR', { month: 'long', year: 'numeric', timeZone: 'UTC' })

/** "2026-12" veya "2026-12-20" → "Aralık 2026" */
export const formatMonth = (isoDate: string) => monthYear.format(new Date(isoDate))

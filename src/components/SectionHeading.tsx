import type { ReactNode } from 'react'

interface Props {
  /** h2'nin kimliği: bölümün aria-labelledby değeri */
  id: string
  /** Üst etiket (küçük, aralıklı büyük harf) */
  label: string
  title: ReactNode
  /** Başlık altındaki kısa açıklama */
  lead?: ReactNode
  /** Koyu zeminde altın, açık zeminde granit */
  dark?: boolean
  className?: string
}

/** Bölüm başı: üst etiket, başlık ve isteğe bağlı açıklama. Tek kutuda durur, ızgarada hücrelere dağılmaz. */
export default function SectionHeading({ id, label, title, lead, dark = false, className = '' }: Props) {
  return (
    <div className={className}>
      <p className={`belir ust-etiket mb-3 ${dark ? 'text-altin-300' : 'text-granit-700'}`}>{label}</p>
      <h2 id={id} className={`belir text-h2 font-zarif ${dark ? 'text-altin-300' : ''}`}>{title}</h2>
      {lead && <p className="mt-4 max-w-prose text-lg text-pretty">{lead}</p>}
    </div>
  )
}

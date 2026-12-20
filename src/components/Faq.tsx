import { faq } from '../lib/faq'
import Icon from './Icon'

/** Tarayıcının kendi akordeonu: JS olmadan ve klavyeyle çalışır, cevaplar HTML'de hazırdır. */
export default function Faq() {
  return (
    <div className="divide-y divide-altin-500 border-y border-altin-500">
      {faq.map(({ q, a }) => (
        <details key={q} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-kakao-700 [&::-webkit-details-marker]:hidden">
            {q}
            <Icon name="asagiOk" className="size-6 transition-transform duration-(--dur-base) ease-out group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <p className="max-w-prose pb-5">{a}</p>
        </details>
      ))}
    </div>
  )
}

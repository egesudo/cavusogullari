import { business } from '../data'
import SignBadge from './SignBadge'

/** Geçici yazı logosu. Gerçek logo gelince yalnızca bu dosya ve favicon değişir. */
export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 ${dark ? 'text-altin-300' : 'text-kirmizi-600'}`}>
      <SignBadge text={false} className="size-12" />
      <span className="flex min-w-0 flex-col font-serif leading-tight">
        <span className="font-semibold sm:text-xl">{business.name}</span>
        <span className={`text-sm font-semibold ${dark ? '' : 'text-yesil-700'}`}>{business.brand.subtitle}</span>
      </span>
    </span>
  )
}

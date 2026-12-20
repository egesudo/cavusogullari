import { business } from '../data'
import SignBadge from './SignBadge'

/** Geçici yazı logosu. Gerçek logo gelince yalnızca bu dosya ve favicon değişir. */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 ${className}`}>
      <SignBadge text={false} className="size-11" />
      <span className="flex min-w-0 flex-col font-serif leading-tight">
        <span className="font-semibold sm:text-xl">{business.name}</span>
        <span className="text-sm">{business.brand.subtitle}</span>
      </span>
    </span>
  )
}

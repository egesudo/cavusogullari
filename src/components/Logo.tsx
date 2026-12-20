import Picture from './Picture'

/** İşletmenin logosu (scripts/media.mjs hazırlar). Saydam zeminlidir, koyu zeminde beyaz etiket üzerine konur. */
export default function Logo({ alt = '', className = 'h-16 lg:h-18' }: { alt?: string; className?: string }) {
  return <Picture name="logo" alt={alt} sizes="11rem" priority className={`w-auto ${className}`} />
}

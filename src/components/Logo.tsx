import Picture from './Picture'

/** İşletmenin logosu (scripts/media.mjs hazırlar). Saydam zeminlidir, koyu zeminde beyaz etiket üzerine konur. */
/** sizes: ekrandaki genişlik. Varsayılan üst çubuktaki boy (yükseklik 4–4,5 rem, en/boy 1,89). */
export default function Logo({ alt = '', className = 'h-16 lg:h-18', sizes = '(min-width: 1024px) 8.5rem, 7.6rem' }: { alt?: string; className?: string; sizes?: string }) {
  return <Picture name="logo" alt={alt} sizes={sizes} priority className={`w-auto ${className}`} />
}

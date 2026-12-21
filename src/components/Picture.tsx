import media from '../data/media.json'

const manifest: Record<string, { width: number; height: number; widths: number[]; v: string } | undefined> = media

interface Props {
  /** media.json içindeki ad, örn. "urun-ekler-01" */
  name: string
  alt: string
  /** Görselin ekranda kapladığı genişlik, örn. "(min-width: 768px) 33vw, 100vw" */
  sizes: string
  /** Yalnızca sayfanın ilk ekrandaki ana görseli için */
  priority?: boolean
  className?: string
}

export default function Picture({ name, alt, sizes, priority = false, className }: Props) {
  const m = manifest[name]
  const common = {
    className,
    decoding: 'async',
    loading: priority ? 'eager' : 'lazy',
    fetchPriority: priority ? 'high' : 'auto',
  } as const

  if (!m) return <img src="/images/placeholder-4x5.webp" alt={alt} width={800} height={1000} {...common} />

  // Ad içerik özetini taşır (scripts/media.mjs): görsel değişince adres de değişir
  const file = (w: number, ext: string) => `/images/v/${name}-${m.v}-${w}.${ext}`
  const srcSet = (ext: string) => m.widths.map((w) => `${file(w, ext)} ${w}w`).join(', ')
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        src={file(m.width, 'webp')}
        alt={alt}
        srcSet={srcSet('webp')}
        sizes={sizes}
        width={m.width}
        height={m.height}
        {...common}
      />
    </picture>
  )
}

import type { ReactNode } from 'react'

interface Props {
  as?: 'div' | 'article' | 'li'
  children: ReactNode
  className?: string
}

/** Ürün kartı: baklava kutusu gibi beyaz, krem zeminden gölgeyle ayrılır. */
export default function Card({ as: Tag = 'div', children, className = '' }: Props) {
  return (
    <Tag className={`overflow-hidden rounded-card border border-mermer-300 bg-white shadow-kart ${className}`}>{children}</Tag>
  )
}

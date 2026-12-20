import type { ReactNode } from 'react'

interface Props {
  as?: 'div' | 'article' | 'li'
  children: ReactNode
  className?: string
}

/** Tepsi kartı: krema zemin, altın ince kenar. */
export default function Card({ as: Tag = 'div', children, className = '' }: Props) {
  return (
    <Tag className={`overflow-hidden rounded-card border border-altin-500 bg-krema-100 ${className}`}>{children}</Tag>
  )
}

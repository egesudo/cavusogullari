import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const variants = {
  /** Ana eylem: açık ve koyu zeminde */
  birincil: 'bg-kirmizi-600 text-white hover:bg-kirmizi-900',
  /** Açık zeminde ikinci eylem */
  ikincil: 'border-2 border-kirmizi-600 text-kirmizi-600 hover:bg-mermer-100',
  /** Yalnızca WhatsApp'a giden eylem */
  whatsapp: 'bg-wa-700 text-white hover:brightness-85',
} as const

interface Base {
  variant?: keyof typeof variants
  icon?: ReactNode
  children: ReactNode
  className?: string
}
type AsButton = Base & { href?: undefined } & Omit<ComponentPropsWithoutRef<'button'>, keyof Base>
type AsLink = Base & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, keyof Base | 'href'>

export default function Button({ variant = 'birincil', icon, children, className = '', ...rest }: AsButton | AsLink) {
  const cls = `inline-flex min-h-12 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-full px-6 py-2 text-center font-semibold transition-[transform,background-color,filter] duration-(--dur-fast) ease-out active:scale-97 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transform-none ${variants[variant]} ${className}`
  const content = (
    <>
      {icon}
      {children}
    </>
  )

  if (rest.href === undefined) {
    const { href: _, ...props } = rest
    return (
      <button type="button" className={cls} {...props}>
        {content}
      </button>
    )
  }
  const { href, ...props } = rest
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={cls} {...props}>
        {content}
      </Link>
    )
  }
  const external = href.startsWith('https://') && { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <a href={href} className={cls} {...external} {...props}>
      {content}
    </a>
  )
}

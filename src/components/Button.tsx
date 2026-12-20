import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const variants = {
  /** Açık zeminde ana eylem */
  birincil: 'bg-kakao-700 text-white hover:bg-kakao-900',
  /** Açık zeminde ikinci eylem */
  ikincil: 'border-2 border-kakao-700 text-kakao-700 hover:bg-krema-100',
  /** Yalnızca WhatsApp'a giden eylem */
  whatsapp: 'bg-wa-700 text-white hover:brightness-85',
  /** Koyu zeminde ana eylem */
  altin: 'bg-altin-500 text-kakao-900 hover:bg-altin-300',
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

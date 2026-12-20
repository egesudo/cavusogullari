import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Container from './Container'

interface Props {
  title: string
  /** İlk cümle: olgusal ve alıntılanabilir (seo-geo.md §6) */
  children?: ReactNode
  /** Üst sayfalar; ana sayfa kendiliğinden eklenir */
  trail?: { to: string; label: string }[]
}

/** İç sayfaların başlık bandı: dilim deseni, gezinti izi ve H1. */
export default function PageHeader({ title, children, trail = [] }: Props) {
  return (
    <div className="relative overflow-hidden bg-granit-900 text-mermer-100">
      <div aria-hidden className="dilim-desen absolute inset-0 text-altin-500 opacity-15" />
      <Container className="relative py-10 sm:py-14">
        <nav aria-label="Gezinti izi">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm">
            {[{ to: '/', label: 'Ana sayfa' }, ...trail].map((t) => (
              <li key={t.to} className="flex items-center gap-2">
                <Link to={t.to} className="inline-flex min-h-11 items-center underline underline-offset-4">{t.label}</Link>
                <span aria-hidden>/</span>
              </li>
            ))}
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <h1 className="mt-2 text-h1 font-semibold text-altin-300">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg">{children}</div>}
      </Container>
    </div>
  )
}

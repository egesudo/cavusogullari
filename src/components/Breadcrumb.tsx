import { Link } from 'react-router-dom'

interface Props {
  /** Bulunulan sayfa */
  current: string
  /** Üst sayfalar; ana sayfa kendiliğinden eklenir */
  trail?: { to: string; label: string }[]
}

export default function Breadcrumb({ current, trail = [] }: Props) {
  return (
    <nav aria-label="Gezinti izi">
      <ol className="flex flex-wrap items-center gap-x-2 text-sm">
        {[{ to: '/', label: 'Ana sayfa' }, ...trail].map((t) => (
          <li key={t.to} className="flex items-center gap-2">
            <Link to={t.to} className="inline-flex min-h-11 items-center underline underline-offset-4">{t.label}</Link>
            <span aria-hidden>/</span>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  )
}

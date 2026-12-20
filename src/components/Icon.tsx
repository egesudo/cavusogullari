import type { ReactNode } from 'react'

/** Tek stil: 24 px ızgara, 1,75 px çizgi, yuvarlak uç, currentColor (ui-ux.md §9). */
const icons = {
  // Ürünler
  pastaDilimi: (
    <>
      <circle cx="8.75" cy="6" r="1.75" />
      <path d="M3.5 12.5 14 6.25c3.9.8 6.5 3.3 6.5 6.25v6.25a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1ZM3.5 12.5h17M3.5 16.1h17" />
    </>
  ),
  ekler: (
    <>
      <rect x="2.75" y="7.75" width="18.5" height="8.5" rx="4.25" />
      <path d="M2.9 11.5c1.5 1.7 3 1.7 4.5 0s3.1-1.7 4.6 0 3.1 1.7 4.6 0 3-1.7 4.5 0" />
    </>
  ),
  baklava: <path d="M12 3 20.5 12 12 21 3.5 12ZM12 8.75 15 12l-3 3.25L9 12Z" />,
  kase: <path d="M3.5 11h17a8.5 8.5 0 0 1-17 0ZM9 20.5h6M7.25 11c0-2.4 2.1-4.25 4.75-4.25S16.75 8.6 16.75 11" />,
  kurabiye: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path strokeWidth="2.25" d="M9 8.75h.01M14.75 8.5h.01M15.5 14h.01M10 15.25h.01M12 11.75h.01" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path strokeWidth="2.25" d="M16.75 7.25h.01" />
    </>
  ),
  cay: (
    <path d="M8 3.5h8c.3 2.2-1.7 3.3-1.7 5.2 0 1.8 2.2 2.6 2.2 4.8 0 2.1-1.5 3.5-3.3 3.5h-2.4c-1.8 0-3.3-1.4-3.3-3.5 0-2.2 2.2-3 2.2-4.8C9.7 6.8 7.7 5.7 8 3.5ZM9 6.5h6M3.5 18.25c1.8 1.6 4.6 2.25 8.5 2.25s6.7-.65 8.5-2.25" />
  ),
  gulenYuz: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8 13.75c.9 1.6 2.3 2.4 4 2.4s3.1-.8 4-2.4M9 9.5h.01M15 9.5h.01" />
    </>
  ),
  // Bilgi ve eylem
  saat: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.25V12l3.25 2" />
    </>
  ),
  konum: (
    <>
      <path d="M12 21s-7-5.8-7-11.2a7 7 0 0 1 14 0C19 15.2 12 21 12 21Z" />
      <circle cx="12" cy="9.75" r="2.5" />
    </>
  ),
  telefon: (
    <path d="M5 3.75h3.2l1.6 4.2-2 1.5a12 12 0 0 0 6.75 6.75l1.5-2 4.2 1.6V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.35A1.5 1.5 0 0 1 5 3.75Z" />
  ),
  sepet: (
    <path d="M3.5 9.5h17l-1.6 9A1.75 1.75 0 0 1 17.2 20H6.8a1.75 1.75 0 0 1-1.7-1.5ZM8 9.5 11 4M16 9.5 13 4M10 13v3.5M14 13v3.5" />
  ),
  yildiz: (
    <path fill="currentColor" d="m12 3.5 2.6 5.3 5.9.85-4.25 4.15 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.65l5.9-.85Z" />
  ),
  kopyala: (
    <>
      <rect x="8.5" y="8.5" width="12" height="12" rx="2.25" />
      <path d="M15.5 5.75V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h.25" />
    </>
  ),
  yolTarifi: (
    <>
      <circle cx="6" cy="18.5" r="2.25" />
      <circle cx="18" cy="5.5" r="2.25" />
      <path d="M8.25 18.5h7.5a3.25 3.25 0 0 0 0-6.5h-7.5a3.25 3.25 0 0 1 0-6.5h7.5" />
    </>
  ),
  disari: <path d="M14 4.5h5.5V10M19.5 4.5l-8 8M18 13.5V18a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V7.5A1.5 1.5 0 0 1 6 6h4.5" />,
  // Arayüz
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  kapat: <path d="m6 6 12 12M18 6 6 18" />,
  arti: <path d="M12 5v14M5 12h14" />,
  eksi: <path d="M5 12h14" />,
  onay: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  sagOk: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  asagiOk: <path d="m6 9.5 6 6 6-6" />,
  duraklat: <path d="M8.5 5.5v13M15.5 5.5v13" />,
  oynat: <path d="M7.5 5 18.5 12l-11 7Z" />,
  // Alerjenler
  sut: <path d="M9.5 3.5h5M10 3.5v3.25L7.5 10.5v8a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-8L14 6.75V3.5M7.5 14h9" />,
  gluten: (
    <path d="M12 21V8c-1.6-1.4-1.6-3.4 0-5 1.6 1.6 1.6 3.6 0 5M12 13.25c-2.8.1-4.4-1.3-4.5-4.25 2.8-.1 4.4 1.3 4.5 4.25ZM12 13.25c2.8.1 4.4-1.3 4.5-4.25-2.8-.1-4.4 1.3-4.5 4.25ZM12 18.5c-2.8.1-4.4-1.3-4.5-4.25 2.8-.1 4.4 1.3 4.5 4.25ZM12 18.5c2.8.1 4.4-1.3 4.5-4.25-2.8-.1-4.4 1.3-4.5 4.25Z" />
  ),
  yumurta: <path d="M12 3.5c3.2 0 6.25 5.2 6.25 9.9 0 4.2-2.7 7.1-6.25 7.1s-6.25-2.9-6.25-7.1C5.75 8.7 8.8 3.5 12 3.5Z" />,
  findik: (
    <path d="M12 5V3M4.5 11C4.9 7.2 7.9 5 12 5s7.1 2.2 7.5 6c-2.4 1.1-4.8.1-7.5.1s-5.1 1-7.5-.1ZM5.75 11.5c0 4.1 2.9 7.1 6.25 9 3.35-1.9 6.25-4.9 6.25-9" />
  ),
  fistik: (
    <path d="M12 20.5c-4.2 0-7-2.6-7-6.6C5 9 8.5 4.5 12 3.5c3.5 1 7 5.4 7 10.4 0 4-2.8 6.6-7 6.6ZM12 3.5C9.9 7 9.1 10 9.1 13c0 3.2 1 5.7 2.9 7.5 1.9-1.8 2.9-4.3 2.9-7.5 0-3-.8-6-2.9-9.5Z" />
  ),
  susam: (
    <path d="M7.5 3.5C9.2 5.4 10 6.9 10 8.2a2.5 2.5 0 0 1-5 0c0-1.3.8-2.8 2.5-4.7ZM16.5 5.5c1.7 1.9 2.5 3.4 2.5 4.7a2.5 2.5 0 0 1-5 0c0-1.3.8-2.8 2.5-4.7ZM11 13.5c1.7 1.9 2.5 3.4 2.5 4.7a2.5 2.5 0 0 1-5 0c0-1.3.8-2.8 2.5-4.7Z" />
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof icons

interface Props {
  name: IconName
  /** Yanında metin yoksa verilir. Verilmezse ikon süs sayılır, ekran okuyucu atlar. */
  label?: string
  className?: string
}

export default function Icon({ name, label, className = 'size-6' }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`ikon shrink-0 ${className}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {icons[name]}
    </svg>
  )
}

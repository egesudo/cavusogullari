import {
  ArrowRight, CakeSlice, Check, ChevronDown, Clock, Cookie, Copy, createLucideIcon, Dessert, ExternalLink, MapPin, Menu, Minus,
  Pause, Phone, Play, Plus, Route, ShoppingBasket, Smile, Star, WifiOff, X, type LucideIcon,
} from 'lucide-react'

// Pakette karşılığı olmayan simgeler, aynı 24 px ızgarada: yerel lezzetler ve Lucide'ın taşımadığı marka logosu
const Ekler = createLucideIcon('ekler', [
  ['rect', { x: 2, y: 6.5, width: 20, height: 11, rx: 5.5, key: 'a' }],
  ['path', { d: 'M2.2 13c1.6 1.6 3.3 1.6 4.9 0s3.3-1.6 4.9 0 3.3 1.6 4.9 0 3.3-1.6 4.9 0', key: 'b' }],
  ['path', { d: 'M8 9.500h.01M12 9.500h.01M16 9.500h.01', key: 'c' }],
])
const Baklava = createLucideIcon('baklava', [['path', { d: 'M12 2 21.5 12 12 22 2.5 12ZM12 8.5 15.25 12 12 15.5 8.75 12Z', key: 'a' }]])
const Cay = createLucideIcon('cay', [
  ['path', { d: 'M8 2.5h8c.3 2.4-1.8 3.6-1.8 5.7 0 2 2.3 2.8 2.3 5.2 0 2.3-1.6 3.8-3.5 3.8h-2c-1.9 0-3.5-1.5-3.5-3.8 0-2.4 2.3-3.2 2.3-5.2C9.8 6.1 7.7 4.9 8 2.5Z', key: 'a' }],
  ['path', { d: 'M9 6h6', key: 'b' }],
  ['path', { d: 'M3 18.75c2 1.8 5 2.5 9 2.5s7-.7 9-2.5', key: 'c' }],
])
const Instagram = createLucideIcon('instagram', [
  ['rect', { x: 2, y: 2, width: 20, height: 20, rx: 5, key: 'a' }],
  ['circle', { cx: 12, cy: 12, r: 4, key: 'b' }],
  ['path', { d: 'M17.5 6.5h.01', key: 'c' }],
])

/** İkon seti: Lucide (ui-ux.md §9). Yalnızca burada adı geçenler siteye girer. */
const icons = {
  // Ürünler
  pastaDilimi: CakeSlice,
  kurabiye: Cookie,
  kase: Dessert,
  ekler: Ekler,
  baklava: Baklava,
  cay: Cay,
  // Bilgi ve eylem
  gulenYuz: Smile,
  saat: Clock,
  konum: MapPin,
  telefon: Phone,
  sepet: ShoppingBasket,
  yildiz: Star,
  kopyala: Copy,
  yolTarifi: Route,
  disari: ExternalLink,
  instagram: Instagram,
  cevrimdisi: WifiOff,
  // Arayüz
  menu: Menu,
  kapat: X,
  arti: Plus,
  eksi: Minus,
  onay: Check,
  sagOk: ArrowRight,
  asagiOk: ChevronDown,
  duraklat: Pause,
  oynat: Play,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof icons

interface Props {
  name: IconName
  /** Yanında metin yoksa verilir. Verilmezse ikon süs sayılır, ekran okuyucu atlar. */
  label?: string
  className?: string
  /** Bölüm ekrana girince çizgi çizgi belirir (lib/effects.ts) */
  draw?: boolean
}

export default function Icon({ name, label, className = 'size-6', draw = false }: Props) {
  const Glyph = icons[name]
  return (
    <Glyph
      // Çizgi her boyda 1,75 px. Çizilen ikonda bu ayar kullanılamaz, 28 px'te aynı kalınlığı 1,5 verir.
      strokeWidth={draw ? 1.5 : 1.75}
      nonScalingStroke={!draw}
      fill={name === 'yildiz' ? 'currentColor' : 'none'}
      className={`shrink-0 ${draw ? 'ikon-ciz' : ''} ${className}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    />
  )
}

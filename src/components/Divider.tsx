/** Bölüm ayracı: altın çizgi arasında üç baklava dilimi. Süs öğesidir. */
export default function Divider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center gap-4 text-altin-500 ${className}`}>
      <span className="h-px flex-1 bg-current" />
      <svg viewBox="0 0 64 24" className="h-6 w-16" fill="currentColor">
        <path d="M32 2 40 12 32 22 24 12ZM12 6l5 6-5 6-5-6ZM52 6l5 6-5 6-5-6Z" />
      </svg>
      <span className="h-px flex-1 bg-current" />
    </div>
  )
}

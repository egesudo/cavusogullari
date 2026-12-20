/** A3: dükkânın içindeki altın harfli şerit. Yalnızca koyu zeminde kullanılır. */
export default function GoldenTrio({ className = '' }: { className?: string }) {
  return (
    <p className={`flex flex-wrap gap-x-3 sm:gap-x-5 font-serif font-light tracking-[0.12em] text-altin-300 ${className}`}>
      {['pasta…', 'baklava…', 'fırın…'].map((word, i) => (
        <span key={word} className="parilti" style={{ animationDelay: `${600 + i * 500}ms` }}>{word}</span>
      ))}
    </p>
  )
}

/** A3: dükkânın içindeki altın harfli şerit. Yalnızca koyu zeminde kullanılır. */
const delays = ['[animation-delay:600ms]', '[animation-delay:1100ms]', '[animation-delay:1600ms]']

export default function GoldenTrio({ className = '' }: { className?: string }) {
  return (
    <p className={`flex flex-wrap gap-x-3 sm:gap-x-5 font-serif font-light tracking-[0.12em] text-altin-300 ${className}`}>
      {['pasta…', 'baklava…', 'fırın…'].map((word, i) => (
        <span key={word} className={`parilti ${delays[i]}`}>{word}</span>
      ))}
    </p>
  )
}

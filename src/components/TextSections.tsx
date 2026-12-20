import Container from './Container'

export interface Section {
  title: string
  text: string
  list?: string[]
}

/** Yasal ve bilgi sayfalarının düz metin bölümleri. */
export default function TextSections({ sections, updated }: { sections: Section[]; updated: string }) {
  return (
    <Container className="py-bolum">
      <div className="max-w-prose space-y-8 text-lg">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-2xl font-semibold">{s.title}</h2>
            <p className="mt-2">{s.text}</p>
            {s.list && (
              <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-karamel-500">
                {s.list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}
        <p className="text-base">Son güncelleme: {updated}</p>
      </div>
    </Container>
  )
}

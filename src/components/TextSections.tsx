import Container from './Container'

/** Yasal ve bilgi sayfalarının düz metin bölümleri. */
export default function TextSections({ sections }: { sections: { title: string; text: string }[] }) {
  return (
    <Container className="py-bolum">
      <div className="max-w-prose space-y-8 text-lg">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-2xl font-semibold">{s.title}</h2>
            <p className="mt-2">{s.text}</p>
          </section>
        ))}
      </div>
    </Container>
  )
}

import Button from '../components/Button'
import Container from '../components/Container'
import SignBadge from '../components/SignBadge'

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-bolum text-center">
      <SignBadge spin className="size-40" />
      <h1 className="mt-8 text-h1 font-semibold">Bu tepsi boş çıktı</h1>
      <p className="mt-4 text-lg">Aradığınız sayfa taşınmış ya da hiç olmamış olabilir.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/lezzetlerimiz">Lezzetlerimize bakın</Button>
        <Button href="/" variant="ikincil">Ana sayfaya dönün</Button>
      </div>
    </Container>
  )
}

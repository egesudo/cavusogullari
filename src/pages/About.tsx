import Container from '../components/Container'
import PageHeader from '../components/PageHeader'
import VideoCard from '../components/VideoCard'
import { business } from '../data'
import { addressLine } from '../lib/maps'
import { hoursText } from '../lib/open-status'

export default function About() {
  return (
    <>
      <PageHeader title="Hakkımızda">
        <p>{business.name}, {addressLine} adresinde hizmet veren bir pastanedir. {hoursText} arası açıktır.</p>
      </PageHeader>
      <Container className="grid items-center gap-10 py-bolum md:grid-cols-2">
        <VideoCard
          name="dukkan-ici"
          alt="Pastanenin içi: yaş pastalar ve tatlılarla dolu aydınlık vitrin, üstünde altın harflerle baklava yazısı"
          sizes="(min-width: 768px) 32rem, 100vw"
          className="kemer mx-auto aspect-3/4 w-full max-w-md"
        />
        <div className="max-w-prose space-y-5 text-lg">
          <h2 className="text-3xl font-semibold">Vitrin, tepsi ve dilim</h2>
          <p>Çavuşoğulları’nın kuruluş yılı {business.founded}. Bu tarih logomuzda da yazar. Bugün {business.branches[0].name}’da da bir şubemiz var.</p>
          <p>Kapıdan girince sizi yaş pastalar ve tatlılarla dolu bir vitrin karşılar. Baklavalar tezgâhta tepsi tepsi durur.</p>
          <p>Müşteri yorumlarında en sık güler yüz, tazelik ve ikram geçiyor. Ayaküstü uğradığında bile çay ikram edildiğini yazanlar var.</p>
        </div>
      </Container>
    </>
  )
}

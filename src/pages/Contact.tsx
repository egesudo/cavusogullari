import BranchCard from '../components/BranchCard'
import Button from '../components/Button'
import Container from '../components/Container'
import Icon from '../components/Icon'
import MapFacade from '../components/MapFacade'
import OpenStatus from '../components/OpenStatus'
import PageHeader from '../components/PageHeader'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { business } from '../data'
import { addressLine, directionsUrl } from '../lib/maps'
import { hoursText } from '../lib/open-status'
import { buildAskLink } from '../lib/whatsapp'

const termClass = 'flex items-center gap-2 font-semibold text-kirmizi-600'

export default function Contact() {
  return (
    <>
      <PageHeader title="İletişim ve konum">
        <p>Halkalı’da iki adresteyiz. Siparişleriniz için aynı numaradan ulaşabilirsiniz.</p>
      </PageHeader>
      <Container className="grid gap-10 pt-bolum pb-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">{business.name}</h2>
          <dl className="mt-6 space-y-6 text-lg">
            <div>
              <dt className={termClass}><Icon name="konum" /> Adres</dt>
              <dd className="mt-1">{addressLine}</dd>
            </div>
            <div>
              <dt className={termClass}><Icon name="saat" /> Çalışma saatleri</dt>
              <dd className="mt-1">{hoursText}<br /><OpenStatus /></dd>
            </div>
            <div>
              <dt className={termClass}><Icon name="telefon" /> Telefon</dt>
              <dd><a href={`tel:${business.phone}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{business.phoneDisplay}</a></dd>
            </div>
            <div>
              <dt className={termClass}><Icon name="instagram" /> Instagram</dt>
              <dd><a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">@{business.instagram.handle}</a></dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={directionsUrl} icon={<Icon name="yolTarifi" />}>Yol tarifi al</Button>
            <Button variant="whatsapp" href={buildAskLink()} icon={<WhatsAppIcon />}>WhatsApp ile Sipariş</Button>
          </div>
        </div>
        <MapFacade />
      </Container>
      <Container className="pb-bolum"><BranchCard /></Container>
    </>
  )
}

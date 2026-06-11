import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import DimRule from '../components/DimRule'
import SpecPlate from '../components/SpecPlate'
import PricingLedger from '../components/PricingLedger'
import FigureStrip from '../components/FigureStrip'
import CTABand from '../components/CTABand'
import { cars, companyImage, img, unsplash } from '../data/cars'

const galleryByCar: Record<string, { src: string; alt: string; caption: string }[]> = {
  'pace-427': [
    {
      src: unsplash(img.cobraFront, 1000),
      alt: 'Gunmetal 427-style roadster approaching head-on on a country road',
      caption: 'Pushrod suspension settled at speed',
    },
    {
      src: companyImage('Roadster_Engine_Bay.jpg'),
      alt: 'V8 engine installed in a PACE 427 engine bay',
      caption: 'Customer car, LS install',
    },
    {
      src: companyImage('Roadster_Carbon_Door_Inner.jpg'),
      alt: 'Carbon-Kevlar inner door structure of the PACE 427',
      caption: 'Carbon/Kevlar door, intrusion bar behind',
    },
    {
      src: companyImage('Brembo_Brakes.jpg'),
      alt: 'Brembo four-piston caliper and drilled rotor on a PACE 427',
      caption: 'Brembo 4-piston, supplied in kit',
    },
    {
      src: companyImage('Pace_Roadster_Roller_Parts.jpg'),
      alt: 'PACE 427 roller kit parts laid out for packing',
      caption: 'Roller stage, packed for delivery',
    },
    {
      src: unsplash(img.cobraParked, 1000),
      alt: 'Black 427-style roadster parked outside a brick storefront',
      caption: 'Gelcoat black, owner build',
    },
  ],
  'pace-gt': [
    {
      src: unsplash(img.gt40Gulf, 1000),
      alt: 'Gulf-liveried GT40 in a classic race paddock',
      caption: 'Gulf wide-body option: +100 mm guards',
    },
    {
      src: unsplash(img.carbon, 1000),
      alt: 'Close detail of woven carbon fibre surface',
      caption: 'Carbon composite, bonded inner panels',
    },
    {
      src: unsplash(img.engineAlloy, 1000),
      alt: 'Polished alloy V8 engine with stacked exhaust headers',
      caption: 'Mid-mounted V8, five transaxle choices',
    },
  ],
  'pace-skeleton': [
    {
      src: unsplash(img.atomClose, 1000),
      alt: 'Driver in an open exoskeleton track car at speed',
      caption: 'Track turnkey available from the factory',
    },
    {
      src: companyImage('Assembly_Shop.jpg'),
      alt: 'Absolute Pace assembly shop with builds in progress',
      caption: 'Assembly floor, Arundel QLD',
    },
    {
      src: companyImage('Brembo_Brakes.jpg'),
      alt: 'Brembo four-piston caliper and drilled rotor',
      caption: 'Brembo 4-piston on 330 mm rotors',
    },
  ],
}

export default function ModelPage({ slug }: { slug: string }) {
  const car = cars.find((c) => c.slug === slug)!
  const gallery = galleryByCar[slug] ?? []
  const cumulative = slug !== 'pace-skeleton'
  const others = cars.filter((c) => c.slug !== slug)

  return (
    <>
      <PageHero
        short
        image={car.heroImage}
        alt={car.heroAlt}
        title={car.name}
        lede={car.tagline}
        plate={
          <>
            Model {car.shortName} · {car.role}
            <br />
            from {car.keyFigures[3].value} inc. GST
          </>
        }
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="lede" style={{ maxWidth: '62ch' }}>
              {car.intro}
            </p>
          </Reveal>
          <Reveal>
            <div style={{ marginTop: 'var(--space-block)' }}>
              <FigureStrip figures={car.keyFigures} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container split" style={{ alignItems: 'start' }}>
          <Reveal>
            <div className="prose">
              {car.body.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <SpecPlate title={`${car.name} — manufacturer's specification`} rows={car.specs} />
          </Reveal>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="band section on-night">
          <div className="container">
            <DimRule label={`${car.shortName} — in the metal`} />
            <div className="gallery">
              {gallery.map((g) => (
                <Reveal key={g.src}>
                  <figure className="band-figure" style={{ borderRadius: 2 }}>
                    <img src={g.src} alt={g.alt} loading="lazy" />
                    <figcaption className="band-caption">{g.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <DimRule label="Pricing — published, in AUD, inc. GST" />
          <Reveal>
            <h2 className="h2" style={{ marginBottom: '2rem' }}>
              {cumulative ? 'Three stages. One total. No surprises.' : 'Pick your build stage.'}
            </h2>
            <PricingLedger stages={car.stages} note={car.stagesNote} cumulative={cumulative} />
          </Reveal>
          <Reveal>
            <div style={{ marginTop: 'var(--space-block)', maxWidth: 'var(--prose)' }}>
              <h3 className="h3">You supply</h3>
              <ul className="check-list" style={{ marginTop: '1rem' }}>
                {car.ownerSupplies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="muted" style={{ marginTop: '1.25rem', fontSize: '0.95rem' }}>
                Progress payments are staged with the build (typically 25% at order, then at
                chassis completion, body fit and delivery). We will quote drivetrain packages and a
                full factory turnkey on request.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title={`Talk to us about a ${car.shortName}`}
        copy="Request the full information pack with drawings, option lists and current lead times, or arrange to see one in build at Arundel."
        subject={`${car.name} enquiry`}
      />

      <section className="section-tight">
        <div className="container" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'baseline' }}>
          <span className="mono muted">Also from the workshop:</span>
          {others.map((o) => (
            <Link key={o.slug} to={`/${o.slug}`} className="text-link">
              {o.name} — {o.role}
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

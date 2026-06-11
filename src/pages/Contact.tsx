import Reveal from '../components/Reveal'
import DimRule from '../components/DimRule'
import SpecPlate from '../components/SpecPlate'
import { contact } from '../data/cars'

export default function Contact() {
  return (
    <>
      <section className="section">
        <div className="container">
          <Reveal>
            <h1 className="display" style={{ fontSize: 'clamp(2.4rem, 6vw, 4.5rem)' }}>
              Talk to the factory
            </h1>
            <p className="lede" style={{ marginTop: '1.25rem' }}>
              Email is best for information packs and quotes; phone is best for build questions.
              Either way you are talking to the people who make the cars, not a call centre.
            </p>
          </Reveal>

          <div className="split" style={{ marginTop: 'var(--space-block)', alignItems: 'start' }}>
            <Reveal>
              <div className="prose">
                <h2 className="h3">Make the enquiry useful</h2>
                <p style={{ marginTop: '0.9rem' }} className="muted">
                  Tell us which car you are considering, the state you would register in, and any
                  engine plans. With those three facts we can send the right information pack,
                  current stage pricing and lead times, and the engineer contacts near you, all in
                  the first reply.
                </p>
                <div style={{ marginTop: '1.75rem', display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                  <a className="btn" href={`mailto:${contact.email}?subject=${encodeURIComponent('Information pack request')}`}>
                    Email the workshop
                  </a>
                  <a className="btn btn-ghost" href="tel:1300548227">
                    Call {contact.phone1300Label}
                  </a>
                </div>
                <div style={{ marginTop: 'var(--space-block)' }}>
                  <DimRule label="Visiting" />
                  <p className="muted">
                    Factory visits are welcome and worth it; the cars convince in person. We are a
                    working workshop rather than a showroom, so contact us beforehand to confirm a
                    time and we will have the right car on the floor.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <SpecPlate
                title="Pace Super Cars Pty Ltd — contact plate"
                rows={[
                  { label: 'Email', value: contact.email },
                  { label: 'Phone', value: `${contact.phone1300} (${contact.phone1300Label})` },
                  { label: 'Workshop', value: contact.phoneLocal },
                  { label: 'Factory', value: contact.address },
                  { label: 'Hours', value: 'Weekdays by arrangement' },
                  { label: 'Entity', value: `${contact.entity} · ${contact.abn}` },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

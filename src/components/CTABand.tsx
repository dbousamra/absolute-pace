import { contact } from '../data/cars'

interface CTABandProps {
  title: string
  copy: string
  buttonLabel?: string
  subject?: string
}

export default function CTABand({ title, copy, buttonLabel = 'Start an enquiry', subject }: CTABandProps) {
  const mailto = `mailto:${contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
  return (
    <section className="cta-band section-tight">
      <div className="container cta-inner" style={{ paddingBlock: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
        <div>
          <h2 className="h2">{title}</h2>
          <p>{copy}</p>
        </div>
        <div style={{ display: 'grid', gap: '0.8rem', justifyItems: 'start' }}>
          <a className="btn" href={mailto}>
            {buttonLabel}
          </a>
          <p className="mono">
            {contact.phone1300Label} · {contact.phone1300}
          </p>
        </div>
      </div>
    </section>
  )
}

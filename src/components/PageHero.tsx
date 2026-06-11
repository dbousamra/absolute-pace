import type { ReactNode } from 'react'

interface PageHeroProps {
  image: string
  alt: string
  title: ReactNode
  lede?: ReactNode
  plate?: ReactNode
  actions?: ReactNode
  short?: boolean
}

export default function PageHero({ image, alt, title, lede, plate, actions, short }: PageHeroProps) {
  return (
    <section className="hero" style={short ? { minHeight: 'clamp(420px, 62svh, 640px)' } : undefined}>
      <img className="hero-img" src={image} alt={alt} fetchPriority="high" />
      <div className="hero-scrim" aria-hidden="true" />
      {plate && <div className="hero-plate">{plate}</div>}
      <div className="container hero-content">
        <h1 className="display">{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {actions && <div className="hero-actions">{actions}</div>}
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import DimRule from '../components/DimRule'
import FigureStrip from '../components/FigureStrip'
import CTABand from '../components/CTABand'
import { cars, companyImage, img, unsplash } from '../data/cars'

export default function Home() {
  return (
    <>
      <PageHero
        image={unsplash(img.heroCobra, 2200)}
        alt="Gunmetal 427-style roadster driving hard out of a corner on a tree-lined road"
        title={
          <>
            <span className="hero-rise">Hand crafted</span>
            <span className="hero-rise">supercars</span>
          </>
        }
        lede="Three cars built around TIG-welded aluminium chassis on the Gold Coast: a 427SC roadster, a 40-inch Le Mans coupe and a V8 exoskeleton clubman. Designed, manufactured and registered in Australia."
        plate={
          <>
            Pace Super Cars Pty Ltd
            <br />
            Arundel QLD · est. as RCR Australia
          </>
        }
        actions={
          <>
            <Link className="btn" to="/pace-427">
              See the cars
            </Link>
            <Link className="btn btn-ghost" to="/build">
              How a build works
            </Link>
          </>
        }
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="split">
              <div className="prose">
                <h2 className="h2">A 1960s silhouette. Nothing else is from 1965.</h2>
                <p style={{ marginTop: '1.5rem' }}>
                  Every Absolute Pace car starts as flat aluminium sheet and billet on our Arundel
                  floor. The chassis is a TIG-welded semi-monocoque, not a pop-riveted tub or a
                  steel ladder; suspension arms and uprights are CNC-machined billet on pushrod
                  geometry; brakes are genuine Brembo. The body over it is carbon composite, or
                  hand-formed aluminium if you ask nicely.
                </p>
                <p>
                  We publish our prices, our dimensions and our registration pathway, because our
                  buyers read spec sheets for sport. Compare everything below against any kit from
                  the US or UK, then add up their freight, GST and left-hand-drive conversion.
                </p>
              </div>
              <Reveal>
                <figure className="band-figure" style={{ borderRadius: 2, overflow: 'clip' }}>
                  <img
                    src={companyImage('CAD_Exploded_Roadster_Rear_Suspension.jpg')}
                    alt="CAD exploded view of the PACE roadster rear suspension assembly"
                    loading="lazy"
                  />
                  <figcaption className="band-caption">
                    Fig. 01 — Rear suspension, exploded CAD, PACE 427
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </Reveal>

          <Reveal>
            <div style={{ marginTop: 'var(--space-block)' }}>
              <FigureStrip
                figures={[
                  { label: 'Chassis material', value: 'Aluminium' },
                  { label: 'Suspension', value: 'CNC billet' },
                  { label: 'Brakes', value: 'Brembo' },
                  { label: 'Build manual', value: '1,000+ pages' },
                  { label: 'Registration', value: 'ICV pathway' },
                ]}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <DimRule label="The cars" />
          {cars.map((car, i) => (
            <Reveal key={car.slug}>
              <Link to={`/${car.slug}`} className={`model-row${i % 2 ? ' flip' : ''}`}>
                <figure>
                  <img src={car.heroImage} alt={car.heroAlt} loading="lazy" />
                </figure>
                <div>
                  <h3>{car.name}</h3>
                  <p className="model-meta">
                    {car.role} · from {car.keyFigures[3].value}
                  </p>
                  <p>{car.tagline}</p>
                  <span className="model-go">Full specification →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band section on-night">
        <div className="container">
          <div className="split flip">
            <Reveal>
              <figure className="band-figure" style={{ borderRadius: 2 }}>
                <img
                  src={unsplash(img.welder, 1200)}
                  alt="Fabricator TIG welding over a workbench in the dark, sparks rising"
                  loading="lazy"
                />
                <figcaption className="band-caption">Pulse-TIG, rotisserie jig, Arundel QLD</figcaption>
              </figure>
            </Reveal>
            <Reveal>
              <div className="prose">
                <h2 className="h2">Why aluminium, why welded</h2>
                <p style={{ marginTop: '1.5rem' }}>
                  A riveted tub works loose; a fibreglass cabin shatters. Our cockpits are welded
                  aluminium safety cells, with 8 mm external side walls on the roadster, a 6 mm
                  cell and breakaway crumple zone on the GT, and anti-intrusion bars inside every
                  door. The complete 427 chassis weighs about 100 kilograms.
                </p>
                <p className="muted">
                  An independent engineer track-tested our 427 demonstrator with a supercharged LSA
                  and six-speed manual, bare aluminium body and all. We believe these are the
                  safest component cars sold in Australia, and we put the certification list on the
                  build page rather than asking you to take our word for it.
                </p>
                <div style={{ marginTop: '1.75rem' }}>
                  <Link className="btn btn-ghost" to="/about">
                    Inside the workshop
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="prose">
                <h2 className="h2">Registrable, and we show our working</h2>
                <p style={{ marginTop: '1.5rem' }}>
                  Every car is engineered for Australia's Individually Constructed Vehicle rules
                  from the first weld: collapsible steering column, door intrusion bars, wiper
                  sweep, lane-change stability, the lot. We hand your signatory engineer a
                  documentation pack covering chassis torsion, bump steer, brake tests and more,
                  and we keep recommended engineers in every state.
                </p>
                <p>
                  No other manufacturer in this market publishes its pricing or its compliance
                  pathway. Both are on this site in full.
                </p>
                <div style={{ marginTop: '1.75rem', display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                  <Link className="btn" to="/build">
                    Build stages &amp; registration
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <figure className="band-figure" style={{ borderRadius: 2 }}>
                <img
                  src={companyImage('Pace_427_Roadster.jpg')}
                  alt="Finished PACE 427 roadster outside the Absolute Pace workshop"
                  loading="lazy"
                />
                <figcaption className="band-caption">PACE 427 demonstrator, street registered</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="Tell us what you want to build"
        copy="Ask for the information pack on any car, talk through engine choices, or book a time to walk the Arundel floor and sit in a finished one."
        subject="Enquiry — Absolute Pace"
      />
    </>
  )
}

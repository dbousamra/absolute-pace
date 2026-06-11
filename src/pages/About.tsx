import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import DimRule from '../components/DimRule'
import CTABand from '../components/CTABand'
import { companyImage, img, unsplash } from '../data/cars'

export default function About() {
  return (
    <>
      <PageHero
        short
        image={unsplash(img.lola52, 2000)}
        alt="Red 1960s sports prototype number 52 in the paddock at a classic race meeting"
        title="The workshop"
        lede="Founded as Race Car Replicas Australia, reborn in 2011 as Absolute Pace: a Gold Coast factory that decided it could engineer the cars better itself."
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <div className="prose">
              <h2 className="h2">We used to assemble someone else's kits</h2>
              <p style={{ marginTop: '1.5rem' }}>
                Absolute Pace began as the Australian arm of an American replica manufacturer. We
                assembled, supported and registered their cars here, and we kept a list of
                everything we would do differently: chassis designed for Australian ICV rules
                rather than retro-engineered to them, cabins sized for real drivers, kits complete
                enough to finish.
              </p>
              <p>
                In 2011 we parted ways with the US factory, registered the Absolute Pace name, and
                built that list. The PACE 427, PACE GT and PACE Skeleton are our own engineering:
                designed in CAD in Queensland, welded on our jigs, machined from billet, and
                supported by the people who drew them. We still supply spares to the cars we
                imported back then, because a factory that abandons its owners was the other thing
                on the list.
              </p>
              <p>
                The business is founder-led and hands-on. Managing director Craig White answers
                the technical forum threads personally, and has for fifteen years.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <figure className="band-figure" style={{ borderRadius: 2 }}>
              <img
                src={companyImage('Cobra_Nationals.jpg')}
                alt="PACE 427 roadsters lined up at the Cobra Nationals"
                loading="lazy"
              />
              <figcaption className="band-caption">Customer cars, Cobra Nationals</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="band section on-night">
        <div className="container">
          <DimRule label="Proven where it counts" />
          <div className="split flip">
            <Reveal>
              <figure className="band-figure" style={{ borderRadius: 2 }}>
                <img
                  src={unsplash(img.lolaDoors, 1200)}
                  alt="1960s sports prototype with doors raised in a busy classic race paddock"
                  loading="lazy"
                />
                <figcaption className="band-caption">The shapes earned their reputation at Le Mans</figcaption>
              </figure>
            </Reveal>
            <Reveal>
              <div className="prose">
                <h2 className="h2">Street car, show car, race car</h2>
                <p style={{ marginTop: '1.5rem' }}>
                  Our customers' cars have run hillclimbs, sprints and circuit days, taken
                  concourse trophies, and covered ordinary Sunday kilometres in traffic, which is
                  the hard part. An independent test engineer has flogged our supercharged 427
                  demonstrator on track; the Skeleton was developed on circuit from the first
                  prototype.
                </p>
                <p className="muted">
                  The point of the aluminium tub, the pushrod suspension and the Brembo hardware is
                  not the brochure. It is that the car still feels tight after its ten-thousandth
                  kilometre.
                </p>
                <div style={{ marginTop: '1.75rem' }}>
                  <Link className="btn btn-ghost" to="/pace-427">
                    Start with the 427
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <div className="prose">
              <h2 className="h2">Visit before you decide</h2>
              <p style={{ marginTop: '1.5rem' }}>
                The factory is at 9A Supply Court, Arundel, ten minutes off the M1 on the Gold
                Coast. You can see chassis on the jigs, kits being packed, and finished cars, and
                measure anything you like. Contact us first so we can have the right car on the
                floor when you arrive.
              </p>
              <div style={{ marginTop: '1.75rem' }}>
                <Link className="btn" to="/contact">
                  Arrange a visit
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <figure className="band-figure" style={{ borderRadius: 2 }}>
              <img
                src={companyImage('Assembly_Shop.jpg')}
                alt="The Absolute Pace assembly shop with several builds in progress"
                loading="lazy"
              />
              <figcaption className="band-caption">Assembly floor, Arundel QLD</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Fifteen years of answering the hard questions"
        copy="Ask us anything: torsional numbers, engineer contacts in your state, what the gelcoat is like to live with. Specific questions get specific answers."
        subject="Workshop enquiry"
      />
    </>
  )
}

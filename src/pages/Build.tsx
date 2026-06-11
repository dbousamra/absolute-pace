import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import DimRule from '../components/DimRule'
import CTABand from '../components/CTABand'
import { companyImage, img, unsplash } from '../data/cars'

const certificationItems = [
  'Chassis torsional and beaming stiffness',
  'Suspension geometry and mounting points',
  'Bump steer measurement',
  'Seats, seat mounts and seat-belt anchorages',
  'Collapsible steering column',
  'Door anti-intrusion bars',
  'Lights and reflectors',
  'Double lane-change manoeuvre',
  'Brake performance test',
  'Brake lines and fuel hoses',
  'Wheels and tyres',
  'Wiper swept area',
  'Head impact requirements',
  'Driver front visibility and steering lock',
]

const stages = [
  {
    n: '01',
    name: 'Starter',
    copy: 'The chassis arrives welded, jig-checked and with the main body fitted, along with the core suspension and brake components. This is the stage where your car becomes real and your garage becomes a workshop.',
  },
  {
    n: '02',
    name: 'Roller',
    copy: 'Steering, pedal box and the remaining suspension assemblies put the car on its own wheels. From here it rolls, steers and stops, and you start making engine decisions in earnest.',
  },
  {
    n: '03',
    name: 'Finishing',
    copy: 'Electrical, fuel, cooling, glass, lighting and trim: everything we supply short of the drivetrain you have chosen. The manual walks each system to a turn-key state ready for engineering sign-off.',
  },
]

export default function Build() {
  return (
    <>
      <PageHero
        short
        image={unsplash(img.sparks, 2000)}
        alt="Cutting head throwing sparks across a steel plate in a dark fabrication shop"
        title={
          <>
            <span className="hero-rise">From crate</span>
            <span className="hero-rise">to rego plate</span>
          </>
        }
        lede="How a stacked three-stage kit, a thousand-page manual and Australia's ICV rules turn into a registered car in your driveway."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="prose">
              <h2 className="h2">Kits that stack, not nickel-and-dime</h2>
              <p style={{ marginTop: '1.5rem' }}>
                Each car ships in three stages you buy as your build (and budget) progresses. The
                stages are complete by design: over 1,000 parts and 3,000 pieces of assembly
                hardware across a 427 kit, packed in colour-coded, compartmented boxes against a
                printed packing list. When a fastener is metric fine, the manual says so and the
                bag is labelled so.
              </p>
              <p>
                The build manuals run 500 to 1,000-plus pages with photographs of every assembly,
                supported by DVD video and by us: phone, email, or bring the problem to Arundel.
                Builders working weekends have finished a 427 in five months.
              </p>
            </div>
          </Reveal>

          <div style={{ marginTop: 'var(--space-block)', display: 'grid', gap: '0', borderTop: '1px solid var(--ink)' }}>
            {stages.map((s) => (
              <Reveal key={s.n}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(3.5rem, 6rem) minmax(8rem, 14rem) 1fr',
                    gap: 'clamp(1rem, 3vw, 2.5rem)',
                    padding: 'clamp(1.5rem, 3vw, 2.25rem) 0',
                    borderBottom: '1px solid var(--hairline)',
                  }}
                >
                  <span className="mono" style={{ color: 'var(--crimson)', fontSize: '1rem' }}>
                    {s.n}
                  </span>
                  <h3 className="h3" style={{ textTransform: 'uppercase', fontStretch: '118%' }}>
                    {s.name}
                  </h3>
                  <p className="muted" style={{ maxWidth: '58ch' }}>
                    {s.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="muted" style={{ marginTop: '1.5rem', maxWidth: 'var(--prose)', fontSize: '0.95rem' }}>
              Six delivery options from workshop pickup to 20 and 40-foot containers for export.
              Build manuals are $395 standalone, credited in full against a kit order. Stage
              payments run 25/25/25/25 on Starter and Finishing, 50/50 on Roller.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="band section on-night">
        <div className="container split flip">
          <Reveal>
            <figure className="band-figure" style={{ borderRadius: 2 }}>
              <img
                src={companyImage('Assembly_Shop.jpg')}
                alt="Cars in build on the Absolute Pace assembly floor"
                loading="lazy"
              />
              <figcaption className="band-caption">Assembly floor, 9A Supply Court, Arundel</figcaption>
            </figure>
          </Reveal>
          <Reveal>
            <div className="prose">
              <h2 className="h2">Rather not build it?</h2>
              <p style={{ marginTop: '1.5rem' }}>
                We build complete turnkey cars at the factory, from track-only Skeletons to fully
                registered 427s and GTs. Tell us the spec and the state it needs to be registered
                in, and we will quote the car, the drivetrain and the paperwork as one number.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <DimRule label="ICV — individually constructed vehicle" />
          <div className="split">
            <Reveal>
              <div className="prose">
                <h2 className="h2">Registration, in plain English</h2>
                <p style={{ marginTop: '1.5rem' }}>
                  Component cars register in Australia as Individually Constructed Vehicles under
                  your state's rules. The sequence: you build the car, a licensed signatory
                  engineer inspects and certifies it, the transport authority issues compliance,
                  and it wears ordinary number plates (club registration is an option in some
                  states, including Victoria).
                </p>
                <p>
                  Our cars are designed to the ICV requirements from the outset, and every kit is
                  backed by a certification pack your engineer can work from directly, covering the
                  items opposite. Engines must meet the emissions standard for their era under ADR
                  37/01; we maintain lists of recommended signatory engineers in each state and
                  spec-sheet templates to file with them.
                </p>
                <p className="muted">
                  Two useful footnotes: a car you construct yourself is exempt from Luxury Car Tax,
                  and specialist insurers (our customers use Shannons and similar) cover agreed
                  value on completed ICVs.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="spec-plate">
                <span className="rivets" aria-hidden="true" />
                <p className="spec-plate-title">Certification pack — supplied with every kit</p>
                <ul className="check-list" style={{ columns: 1 }}>
                  {certificationItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <DimRule label="Asked often" />
          <Reveal>
            <div className="faq" style={{ maxWidth: '80ch' }}>
              <details>
                <summary>How long does a build actually take?</summary>
                <div>
                  <p>
                    Our fastest customer finished a 427 in five months of part-time work; a year to
                    eighteen months of weekends is typical for a first build. The GT runs closer to
                    six months part-time for the assembly itself. The manual sequences the work so
                    the car is never blocking your garage half-finished and unmovable.
                  </p>
                </div>
              </details>
              <details>
                <summary>Do kit cars deserve their reputation?</summary>
                <div>
                  <p>
                    The bad ones earned it: fibreglass tubs, trailing-arm rear ends, no
                    documentation, no factory. We have engineered a different proposition,
                    an aluminium semi-monocoque with race-car suspension, certified against the ICV
                    requirements, with a 1,000-page manual and a factory that answers the phone.
                    Compare the engineering line by line; that is exactly why we publish it.
                  </p>
                </div>
              </details>
              <details>
                <summary>What tools and skills do I need?</summary>
                <div>
                  <p>
                    Standard hand tools, a torque wrench, and patience. There is no welding,
                    machining or fibreglass work in the build; every structural weld leaves our
                    factory finished. Where a job needs a special tool, we either include it in the
                    kit or the manual shows the workshop-made alternative.
                  </p>
                </div>
              </details>
              <details>
                <summary>Can I see the cars before ordering?</summary>
                <div>
                  <p>
                    Yes, and you should. We are at 9A Supply Court, Arundel on the Gold Coast;
                    contact us beforehand so the right car is on the floor and there is time for a
                    proper walk-through. Sitting in a 427 settles the "will I fit" question faster
                    than any spec sheet (you will, to about 6'5").
                  </p>
                </div>
              </details>
              <details>
                <summary>Do you ship interstate and overseas?</summary>
                <div>
                  <p>
                    Six options, from factory pickup through interstate road freight to 20 and
                    40-foot container export. Kits are crated against the packing list and insured
                    in transit; we have supported builds across Australia and export markets since
                    the Race Car Replicas Australia days.
                  </p>
                </div>
              </details>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Ask the build questions now, not at stage two"
        copy="Tell us your state, your engine plans and your garage situation. We will tell you exactly what the path to plates looks like from there."
        subject="Build & registration enquiry"
      />
    </>
  )
}

export function unsplash(id: string, w = 1600): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`
}

export function companyImage(file: string): string {
  return `${import.meta.env.BASE_URL}images/company/${file}`
}

export const img = {
  heroCobra: 'photo-1774751114540-5acff4273f60',
  cobraSide: 'photo-1774751113390-7b908b335640',
  cobraFront: 'photo-1774751110073-f334cb1f27bd',
  cobraHeadOn: 'photo-1774751108721-63e7424afac1',
  cobraParked: 'photo-1780247918814-dd71bf1bc275',
  gt40Gulf: 'photo-1753522596242-2d3ca667ecb9',
  gt40Black: 'photo-1603182051386-71a55ce5e933',
  lola52: 'photo-1780409746640-ec126c6fa0b1',
  lolaDoors: 'photo-1780409746658-0ce0c18cdebf',
  atomTrack: 'photo-1679002041667-7ab4c2935317',
  atomClose: 'photo-1679002046293-cb63ff0022e9',
  welder: 'photo-1698664683348-f9f35b809821',
  sparks: 'photo-1711418235334-8895331a6cf9',
  engineAlloy: 'photo-1552656967-7a0991a13906',
  carbon: 'photo-1758563920442-280b4e7afe7a',
} as const

export interface PriceStage {
  stage: string
  price: number
  summary: string
  includes: string[]
}

export interface SpecRow {
  label: string
  value: string
}

export interface Car {
  slug: string
  name: string
  shortName: string
  role: string
  tagline: string
  heroImage: string
  heroAlt: string
  intro: string
  body: string[]
  specs: SpecRow[]
  stages: PriceStage[]
  stagesNote: string
  ownerSupplies: string[]
  keyFigures: SpecRow[]
}

export const formatAud = (n: number) =>
  n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 })

export const cars: Car[] = [
  {
    slug: 'pace-427',
    name: 'PACE 427',
    shortName: '427',
    role: '427SC roadster',
    tagline: 'Something old, something new.',
    heroImage: unsplash(img.cobraSide, 2000),
    heroAlt: 'Gunmetal PACE 427 style roadster at speed on a country road, side profile',
    intro:
      'An authentic 427SC body shape over a chassis the original never had: a TIG-welded aluminium semi-monocoque weighing around 100 kilograms, pushrod suspension on CNC-machined billet uprights, and Brembo brakes at all four corners.',
    body: [
      'The cockpit is a welded aluminium safety cell with 8 mm external side walls and Kevlar-reinforced doors carrying anti-intrusion bars; there is no fibreglass cabin panelling anywhere in the car. The body is carbon-composite in gloss gelcoat, about 46 kilograms, with a hand-formed aluminium body available for those who want the full Alumina treatment.',
      'Power comes from your choice of Ford Windsor, Ford Coyote 5.0 or GM LS V8s, naturally aspirated or supercharged, through a Tremec 5 or 6-speed and a ZF aluminium independent rear end on chromoly axles. Finished cars run 950 to 1,150 kilograms; our demonstrator is 1,050 kilograms with 650 horsepower.',
      'The cabin fits drivers over 6\'5", the exhaust tucks into a recess for a low stance without scraping, and the boot hides under the floor. It is a 1960s silhouette designed around people who actually drive.',
    ],
    specs: [
      { label: 'Chassis', value: 'TIG-welded aluminium semi-monocoque, ~100 kg' },
      { label: 'Safety cell', value: 'Welded aluminium cockpit, 8 mm side walls, door intrusion bars' },
      { label: 'Body', value: 'Carbon composite ~46 kg (optional hand-formed aluminium)' },
      { label: 'Suspension', value: 'Pushrod front and rear, CNC billet A-arms and uprights' },
      { label: 'Brakes', value: 'Brembo 4-piston, 300–350 mm rotors, Tilton adjustable pedal box' },
      { label: 'Engine options', value: 'Ford Windsor / Coyote 5.0, GM LS 5.7–7.0 L, NA or supercharged' },
      { label: 'Transmission', value: 'Tremec 5 or 6-speed manual' },
      { label: 'Differential', value: 'ZF aluminium IRS, optional LSD, 4340 chromoly axles' },
      { label: 'Wheelbase', value: '2,286 mm' },
      { label: 'Length', value: '4,000 mm with bumpers' },
      { label: 'Track width', value: '1,700 mm front / 1,780 mm rear' },
      { label: 'Finished weight', value: '950–1,150 kg' },
    ],
    stages: [
      {
        stage: 'Starter',
        price: 36995,
        summary: 'The structure of the car.',
        includes: ['Aluminium semi-monocoque chassis', 'Main body fitted', 'Core suspension and brake components'],
      },
      {
        stage: 'Roller',
        price: 17495,
        summary: 'Everything to put it on its wheels.',
        includes: ['Remaining suspension assemblies', 'Steering and pedal box', 'Rolling hardware'],
      },
      {
        stage: 'Finishing',
        price: 38995,
        summary: 'Everything except your drivetrain.',
        includes: ['Electrical system and lighting', 'Fuel system and cooling', 'Trim, glass and fittings'],
      },
    ],
    stagesNote:
      'Add-on stages are priced with the 20% combined-order discount applied. Over 1,000 parts and 3,000 pieces of assembly hardware across the three stages, with a four-volume, 1,000-plus page build manual ($395, credited against your kit order). Builders working part time have finished in as little as five months.',
    ownerSupplies: ['Engine and gearbox', 'Differential centre', 'Exhaust system', 'Interior trimming', 'Tyres', 'Paint (or keep the gelcoat finish)'],
    keyFigures: [
      { label: 'Chassis', value: '100 kg' },
      { label: 'Body', value: '46 kg' },
      { label: 'Brakes', value: 'Brembo' },
      { label: 'From', value: '$36,995' },
    ],
  },
  {
    slug: 'pace-gt',
    name: 'PACE GT',
    shortName: 'GT',
    role: 'Le Mans coupe',
    tagline: 'Forty inches tall. Fits a six-five driver.',
    heroImage: unsplash(img.gt40Black, 2000),
    heroAlt: 'Black PACE GT style coupe with roundel number 2 at speed on a circuit',
    intro:
      'A highly accurate GT40-shape body, inner panels and all, over a TIG-welded aluminium semi-monocoque with a breakaway front crumple zone, a 6 mm-walled cockpit safety cell and a structural four-point cage. Body and chassis together: about 250 kilograms.',
    body: [
      'Most replicas of this car are pop-riveted together the way they were in 1965. The PACE GT is not: the tub is fully TIG-welded, the twin fuel tanks sit in rigid enclosures, and the carbon-composite body carries original-style epoxy-bonded inner panels, a double-skinned roof and Kevlar-reinforced doors. Standard bodywork or the Gulf wide-body with 100 mm wider guards.',
      'The engine sits lower and further forward than in other replicas, behind your choice of Ford Windsor, Coyote or GM LS power, driving through a ZF, Porsche, Audi, Ricardo or Albins sequential transaxle.',
      'The original earned its name from a 40-inch roof. Ours keeps the height and re-engineers the cabin so a 6\'5" driver fits with a helmet on. Finished cars run 1,000 to 1,200 kilograms, and air conditioning is included in the finishing kit, because Queensland.',
    ],
    specs: [
      { label: 'Chassis', value: 'TIG-welded aluminium semi-monocoque, breakaway crumple zone' },
      { label: 'Safety', value: '6 mm cockpit cell, structural 4-point roll cage, enclosed twin tanks' },
      { label: 'Body', value: 'Carbon composite with bonded inner panels; standard or Gulf wide-body' },
      { label: 'Doors', value: 'Kevlar/carbon reinforced, double-skinned roof sections' },
      { label: 'Suspension', value: 'Pushrod front and rear, CNC billet A-arms and uprights' },
      { label: 'Brakes', value: 'Brembo 4-piston, 348–350 mm rotors' },
      { label: 'Engine options', value: 'Ford Windsor / Coyote 5.0, GM LS (naturally aspirated)' },
      { label: 'Transaxle', value: 'ZF, Porsche, Audi, Ricardo or Albins sequential' },
      { label: 'Wheelbase', value: '2,400 mm' },
      { label: 'Length', value: '4,200 mm' },
      { label: 'Height', value: '1,016 mm (40 inches)' },
      { label: 'Finished weight', value: '1,000–1,200 kg' },
    ],
    stages: [
      {
        stage: 'Starter',
        price: 45995,
        summary: 'Tub, body and core structure.',
        includes: ['Welded aluminium semi-monocoque', 'Fitted body with inner panels', 'Core suspension and brake components'],
      },
      {
        stage: 'Roller',
        price: 19995,
        summary: 'Onto its wheels.',
        includes: ['Remaining suspension assemblies', 'Steering and pedal box', 'Rolling hardware'],
      },
      {
        stage: 'Finishing',
        price: 43495,
        summary: 'Everything except engine and transaxle.',
        includes: ['Electrical system and lighting', 'Fuel system and cooling', 'Air conditioning', 'Trim, glass and fittings'],
      },
    ],
    stagesNote:
      'Add-on stages carry the 20% loyalty discount. The 500–600 page build manual and DVD walk every assembly; budget around six months part time. Air conditioning ships in the finishing kit as standard.',
    ownerSupplies: ['Engine', 'Transaxle', 'Exhaust system', 'Interior trimming', 'Tyres', 'Paint'],
    keyFigures: [
      { label: 'Height', value: '40 in' },
      { label: 'Body + chassis', value: '250 kg' },
      { label: 'Transaxles', value: '5 options' },
      { label: 'From', value: '$45,995' },
    ],
  },
  {
    slug: 'pace-skeleton',
    name: 'PACE Skeleton',
    shortName: 'Skeleton',
    role: 'exoskeleton clubman',
    tagline: 'A V8 where a four-cylinder usually apologises.',
    heroImage: unsplash(img.atomTrack, 2000),
    heroAlt: 'Open exoskeleton track car cornering hard on a race circuit',
    intro:
      'A modern reading of the clubman formula: an aluminium exoskeletal tube chassis you can see straight through, an all-alloy GM V8 where the formula usually puts a four-cylinder, and a power-to-weight ratio that embarrasses cars at five times the price.',
    body: [
      'The chassis is pulse-TIG welded on rotisserie jigs with an integral floor, bulkhead and firewall and integrated roll hoops. Front suspension arms are CNC billet, the rears chromoly, with Brembo 4-piston calipers on 330 mm rotors behind 18-inch wheels. Twin radiators keep an alloy Chev V8 happy on a 40-degree track day.',
      'Buy it at any stage from Starter to a complete track-ready turnkey. The Street kit adds lights, indicators, fenders, an electronic steering lock and the ADR dash plaque: everything the engineer needs to sign it off for the road.',
      'Simple, elegant, no compromise. It is the cheapest way we know to make a supercar owner check his mirrors.',
    ],
    specs: [
      { label: 'Chassis', value: 'Aluminium exoskeleton, pulse-TIG welded on rotisserie jigs' },
      { label: 'Structure', value: 'Integral floor, bulkhead and firewall, integrated roll hoops' },
      { label: 'Suspension', value: 'CNC billet front arms, chromoly rear arms' },
      { label: 'Brakes', value: 'Brembo 4-piston, 330 mm rotors' },
      { label: 'Engine', value: 'All-aluminium GM V8' },
      { label: 'Cooling', value: 'Twin radiators' },
      { label: 'Wheels', value: '18 × 8.5 in front / 18 × 10.5 in rear' },
      { label: 'Instruments', value: 'DigiDash 2 Lite (Pro+ race option)' },
      { label: 'Race options', value: 'QA1 double-adjustable shocks, front wing' },
      { label: 'Use', value: 'Street and track; ADR-compliant street kit available' },
    ],
    stages: [
      {
        stage: 'Starter',
        price: 24995,
        summary: 'Chassis and core structure.',
        includes: ['Welded exoskeleton chassis', 'Core suspension components', 'Build documentation'],
      },
      {
        stage: 'Track',
        price: 37995,
        summary: 'Complete track-day specification.',
        includes: ['Full suspension and Brembo brakes', 'Cooling and fuel systems', 'DigiDash instruments, wheels'],
      },
      {
        stage: 'Street',
        price: 44995,
        summary: 'Road-registrable specification.',
        includes: ['Everything in Track', 'Lights, indicators and fenders', 'Electronic steering lock, ADR dash plaque', 'Passenger aeroscreen'],
      },
    ],
    stagesNote:
      'Skeleton stage prices are full kit prices, not add-ons; buy in at any stage, including a complete track-only turnkey built by us. Engine and gearbox are owner-supplied on all kits.',
    ownerSupplies: ['Engine and gearbox', 'Tyres', 'Paint or wrap if desired'],
    keyFigures: [
      { label: 'Chassis', value: 'Exo-tube' },
      { label: 'Power', value: 'Alloy V8' },
      { label: 'Rotors', value: '330 mm' },
      { label: 'From', value: '$24,995' },
    ],
  },
]

export const contact = {
  email: 'sales@absolutepace.com',
  phone1300: '1300 548 227',
  phone1300Label: '1300 KIT CAR',
  phoneLocal: '(07) 3103 0957',
  address: '9A Supply Court, Arundel QLD 4214',
  abn: 'ABN 57 646 620 608',
  entity: 'Pace Super Cars Pty Ltd',
}

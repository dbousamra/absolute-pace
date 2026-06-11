# Design

Aesthetic lane: **engineering document, not showroom**. The site reads like a beautifully set homologation dossier / build manual for 1960s Le Mans shapes: white paper, machined rules, mono spec data, one blood-crimson signal colour, interleaved with full-bleed dark photography bands. Deliberately opposite to the category's dark-charcoal-slider template.

## Color

OKLCH throughout. Strategy: **Committed** — crimson carries identity on CTAs, rules, kickers, and full sections; paper-white carries the document.

```css
--bg:        oklch(1 0 0);             /* pure white paper */
--surface:   oklch(0.955 0.004 0);     /* alloy grey panel */
--ink:       oklch(0.17 0.012 0);      /* near-black, faint crimson cool */
--muted:     oklch(0.42 0.015 0);      /* secondary text, ≥7:1 on white */
--crimson:   oklch(0.50 0.20 0);       /* primary: blood crimson (seed hue 353±10) */
--crimson-deep: oklch(0.38 0.155 0);   /* hover / drenched panels */
--steel:     oklch(0.30 0.05 255);     /* accent: gunmetal steel blue, links/badges */
--night:     oklch(0.13 0.01 0);       /* dark photo-band / footer ground */
--night-ink: oklch(0.96 0.005 0);      /* text on night */
```

White text on crimson fills (Helmholtz-Kohlrausch). Dark sections get +0.05 line-height.

## Typography

- **Archivo Variable** (single family, weight 100-900 + width axis): Expanded Black caps for display (race-livery energy), SemiExpanded Bold for section heads, normal width 400/500 for body. Self-hosted via @fontsource-variable/archivo.
- **Fragment Mono** for spec data, figures, prices, captions, plate labels. Never for body prose.
- Scale: fluid clamp, ratio ≥1.3. Display ceiling 6rem. Display letter-spacing ≥ -0.03em. `text-wrap: balance` on headings.

## Recurring motifs

- **Chassis-plate spec blocks**: bordered mono tables resembling stamped VIN/compliance plates.
- **Dimension rules**: 1px hairlines with mono end-labels (like engineering drawing callouts) to separate sections; replaces the eyebrow-kicker reflex.
- **Stage pricing ledger**: Starter / Roller / Finishing presented as a parts-ledger artefact with real AUD figures.
- Full-bleed photography bands on `--night` between document sections; scrim gradients keep overlay text ≥4.5:1.

## Layout

12-col fluid grid, max content width 1200px; spec/document sections run narrower (~72ch). Asymmetric splits (7/5, 8/4) over centered stacks. Generous clamp() section spacing with tight intra-group spacing.

## Motion

Quiet and mechanical: 300-450ms ease-out-quint translate/fade reveals (default-visible, JS adds initial state), hero headline staggered rise on load, no parallax gimmicks. Full `prefers-reduced-motion` fallback to instant.

## Components

Nav (transparent over hero → solid night on scroll), Footer (night, full disclaimer), PageHero (full-bleed photo + scrim), SpecSheet (chassis-plate table), PricingStages (ledger), ModelCard (asymmetric, not identical card grid), EnquiryCTA (crimson band), Reveal util.

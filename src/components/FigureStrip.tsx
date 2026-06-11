import type { SpecRow } from '../data/cars'

/** Dimension callouts along a ruled strip, like an engineering drawing's title block. */
export default function FigureStrip({ figures }: { figures: SpecRow[] }) {
  return (
    <div className="figure-strip">
      {figures.map((f) => (
        <div key={f.label}>
          <span className="mono">{f.label}</span>
          <strong>{f.value}</strong>
        </div>
      ))}
    </div>
  )
}

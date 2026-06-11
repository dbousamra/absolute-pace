import { formatAud, type PriceStage } from '../data/cars'

interface PricingLedgerProps {
  stages: PriceStage[]
  note?: string
  /** When stages stack (427/GT add-on kits), show a summed total row. */
  cumulative?: boolean
}

export default function PricingLedger({ stages, note, cumulative }: PricingLedgerProps) {
  const total = stages.reduce((sum, s) => sum + s.price, 0)

  return (
    <div>
      <div className="ledger">
        {stages.map((stage, i) => (
          <div className="ledger-row" key={stage.stage}>
            <div className="ledger-stage">
              {stage.stage}
              <span className="mono">{stage.summary}</span>
            </div>
            <ul className="ledger-includes">
              {stage.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="ledger-price">
              {cumulative && i > 0 ? '+ ' : ''}
              {formatAud(stage.price)}
            </div>
          </div>
        ))}
        {cumulative && (
          <div className="ledger-row ledger-total">
            <div className="ledger-stage">Complete kit</div>
            <ul className="ledger-includes" />
            <div className="ledger-price">{formatAud(total)}</div>
          </div>
        )}
      </div>
      {note && <p className="ledger-note">{note}</p>}
    </div>
  )
}

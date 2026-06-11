/** Engineering-drawing callout: hairline with an embedded mono label. */
export default function DimRule({ label }: { label: string }) {
  return (
    <div className="dim-rule" aria-hidden="true">
      <span>{label}</span>
    </div>
  )
}

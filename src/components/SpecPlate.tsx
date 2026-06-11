import type { SpecRow } from '../data/cars'

export default function SpecPlate({ title, rows }: { title: string; rows: SpecRow[] }) {
  return (
    <div className="spec-plate">
      <span className="rivets" aria-hidden="true" />
      <p className="spec-plate-title">{title}</p>
      <table className="spec-table">
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

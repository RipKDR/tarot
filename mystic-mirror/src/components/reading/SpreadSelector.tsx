import { SPREADS } from '../../data/spreads'
import { Button } from '../ui/Button'

interface Props {
  value: string
  onChange: (key: string) => void
}

export function SpreadSelector({ value, onChange }: Props) {
  return (
    <div className="panel section">
      <div className="muted">Choose a spread</div>
      <div className="card-grid">
        {Object.entries(SPREADS).map(([key, spread]) => (
          <div key={key} className="panel card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700 }}>{spread.name}</div>
                <div className="muted">{spread.description}</div>
              </div>
              <Button
                variant={key === value ? 'primary' : 'outline'}
                onClick={() => onChange(key)}
              >
                {key === value ? 'Selected' : 'Select'}
              </Button>
            </div>
            <div className="badge-row" style={{ marginTop: 10 }}>
              <div className="pill">{spread.cardCount} cards</div>
            </div>
            <ul className="list" style={{ marginTop: 8 }}>
              {spread.positions.slice(0, 4).map((pos) => (
                <li key={pos.id}>
                  <span className="accent">#{pos.id}</span> {pos.name}
                </li>
              ))}
              {spread.positions.length > 4 && <li className="muted">+ more positions</li>}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}


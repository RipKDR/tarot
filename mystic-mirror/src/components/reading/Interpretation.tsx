import { Button } from '../ui/Button'

interface Props {
  interpretation?: string
  reflectionPrompt?: string
  loading?: boolean
  error?: string
}

export function Interpretation({ interpretation, reflectionPrompt, loading, error }: Props) {
  if (loading) {
    return (
      <div className="panel section">
        <div className="muted">Generating interpretation...</div>
      </div>
    )
  }
  if (error) {
    return (
      <div className="panel section">
        <div style={{ color: '#e06262' }}>{error}</div>
      </div>
    )
  }
  if (!interpretation) {
    return (
      <div className="panel section">
        <div className="muted">Interpretation will appear here after you draw.</div>
      </div>
    )
  }
  return (
    <div className="panel section">
      <div className="muted">Interpretation</div>
      <div style={{ whiteSpace: 'pre-wrap' }}>{interpretation}</div>
      {reflectionPrompt && (
        <div className="surface-subtle" style={{ marginTop: 12 }}>
          <div className="section-heading">
            <div className="muted">Reflection prompt</div>
            <Button
              variant="ghost"
              size="md"
              type="button"
              onClick={() => {
                if (navigator?.clipboard) {
                  void navigator.clipboard.writeText(reflectionPrompt)
                }
              }}
            >
              Copy
            </Button>
          </div>
          <div style={{ marginTop: 6 }}>{reflectionPrompt}</div>
        </div>
      )}
    </div>
  )
}


import { useMemo, useState } from 'react'
import { IntentionInput } from '../components/reading/IntentionInput'
import { SpreadSelector } from '../components/reading/SpreadSelector'
import { DeckSelector } from '../components/cards/DeckSelector'
import { ShuffleAnimation } from '../components/cards/ShuffleAnimation'
import { CardSpread } from '../components/cards/CardSpread'
import { Interpretation } from '../components/reading/Interpretation'
import { Button } from '../components/ui/Button'
import { useReading } from '../hooks/useReading'
import { SPREADS } from '../data/spreads'
import { useContextBlock } from '../hooks/useContext'
import { generateInterpretation, generateReflectionPrompt } from '../services/gemini'
import { useReadingStore } from '../stores/readingStore'
import { useUserStore } from '../stores/userStore'
import { useUIStore } from '../stores/uiStore'

export function ReadingPage() {
  const {
    spreadType,
    question,
    deckUsed,
    cards,
    setQuestion,
    setDeckUsed,
    drawForSpread,
    setInterpretation,
    setReflectionPrompt,
    setStatus,
    status,
  } = useReading()
  const { context, loading: contextLoading, error: contextError } = useContextBlock(question)
  const [aiLoading, setAiLoading] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const [savedMessage, setSavedMessage] = useState<string | undefined>()
  const { updateProfile, profile } = useUserStore()
  const { setPage } = useUIStore()
  const spread = useMemo(() => SPREADS[spreadType], [spreadType])

  const handleDraw = () => {
    setStatus('shuffling')
    setTimeout(() => {
      drawForSpread(spreadType)
    }, 300)
  }

  const handleInterpret = async () => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY
    if (!apiKey) {
      setError('Gemini API key missing. Add VITE_GEMINI_API_KEY to .env.local.')
      return
    }
    if (!cards.length) {
      setError('Draw cards first.')
      return
    }
    setError(undefined)
    setAiLoading(true)
    try {
      const text = await generateInterpretation(apiKey, context, spread.name, question ?? '', cards)
      setInterpretation(text)
      const reflection = await generateReflectionPrompt(apiKey, context, text)
      setReflectionPrompt(reflection)
      useReadingStore.setState({ status: 'interpreted' })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setAiLoading(false)
    }
  }

  const handleSave = async () => {
    const reading = await useReadingStore.getState().saveReading()
    setSavedMessage('Reading saved locally.')
    if (profile) {
      const nextStreak = (profile.currentStreak ?? 0) + 1
      await updateProfile({
        readingsCount: (profile.readingsCount ?? 0) + 1,
        currentStreak: nextStreak,
        longestStreak: Math.max(profile.longestStreak ?? 0, nextStreak),
      })
    }
    return reading
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="panel section">
        <div className="section-heading">
          <div>
            <div className="muted">Reading flow</div>
            <h3 style={{ margin: 0 }}>Set intention → pick spread → draw</h3>
          </div>
          <Button variant="outline" onClick={() => useReadingStore.getState().reset()}>
            Reset
          </Button>
        </div>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <IntentionInput value={question ?? ''} onChange={setQuestion} />
          <DeckSelector value={deckUsed} onChange={setDeckUsed} />
        </div>
        <SpreadSelector value={spreadType} onChange={(k) => useReadingStore.setState({ spreadType: k })} />
        <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
          <Button onClick={handleDraw}>Shuffle & Draw</Button>
          <Button variant="outline" onClick={handleInterpret} disabled={aiLoading || contextLoading}>
            {aiLoading ? 'Generating...' : 'Interpret with Gemini'}
          </Button>
          <Button variant="ghost" onClick={handleSave} disabled={status !== 'interpreted'}>
            Save reading
          </Button>
          <Button variant="ghost" onClick={() => setPage('journal')}>
            Journal after reading
          </Button>
        </div>
        {status === 'shuffling' && <ShuffleAnimation active />}
      </div>

      <div className="two-col">
        <div className="grid" style={{ gap: 12 }}>
          {cards.length > 0 && <CardSpread spread={spread} cards={cards} />}
          <Interpretation
            interpretation={useReadingStore.getState().interpretation}
            reflectionPrompt={useReadingStore.getState().reflectionPrompt}
            loading={aiLoading}
            error={error}
          />
          {savedMessage && <div className="panel section muted">{savedMessage}</div>}
        </div>

        <div className="panel section" style={{ alignSelf: 'start' }}>
          <div className="muted">Context for Gemini</div>
          {contextLoading ? (
            <div className="skeleton" style={{ height: 80 }} />
          ) : contextError ? (
            <div style={{ color: '#e06262' }}>{contextError.message}</div>
          ) : (
            <div className="surface-subtle" style={{ whiteSpace: 'pre-wrap', marginTop: 8 }}>
              {context || 'No recent context yet. Add a journal entry to enrich readings.'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


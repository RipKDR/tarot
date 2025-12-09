import { JournalEntry } from '../components/journal/JournalEntry'
import { JournalList } from '../components/journal/JournalList'

export function JournalPage() {
  return (
    <div className="grid" style={{ gap: 16 }}>
      <JournalEntry />
      <JournalList />
    </div>
  )
}


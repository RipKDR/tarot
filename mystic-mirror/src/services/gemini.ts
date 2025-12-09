import { TAROT_CARDS } from '../data/tarotCards'
import { GEMINI_PROMPT, REFLECTION_PROMPT } from '../data/prompts'
import type { SavedReadingCard } from '../types'

const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent'

function cardLabel(card: SavedReadingCard) {
  const found = TAROT_CARDS.find((c) => c.id === card.cardId)
  if (!found) return `Card ${card.cardId}`
  return `${found.name}${card.isReversed ? ' (reversed)' : ''}`
}

export async function generateInterpretation(
  apiKey: string,
  contextBlock: string,
  spreadType: string,
  userQuestion: string,
  cards: SavedReadingCard[],
) {
  const cardsWithPositions = cards.map(cardLabel).join(', ')
  const prompt = GEMINI_PROMPT.replace('{contextBlock}', contextBlock)
    .replace('{spreadType}', spreadType)
    .replace('{userQuestion}', userQuestion || 'No question provided')
    .replace('{cardsWithPositions}', cardsWithPositions)

  const res = await fetch(`${API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }),
  })

  if (!res.ok) {
    throw new Error(`Gemini request failed: ${res.status} ${res.statusText}`)
  }

  const data = await res.json()
  const text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ??
    'No interpretation returned. Please try again.'
  return text as string
}

export async function generateReflectionPrompt(apiKey: string, contextBlock: string, interpretation: string) {
  const prompt = `${REFLECTION_PROMPT}

CONTEXT:
${contextBlock}

INTERPRETATION:
${interpretation}`

  const res = await fetch(`${API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }),
  })

  if (!res.ok) {
    throw new Error(`Gemini reflection prompt failed: ${res.status} ${res.statusText}`)
  }
  const data = await res.json()
  const text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ??
    'No reflection prompt returned. Use your own reflection question for now.'
  return text as string
}


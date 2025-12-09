import type { ChangeEvent } from 'react'
import { Input } from '../ui/Input'

interface Props {
  value: string
  onChange: (value: string) => void
}

export function IntentionInput({ value, onChange }: Props) {
  const handle = (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)
  return (
    <Input
      label="Intention"
      description="Set a focus or question to weave into your reading."
      placeholder="What's on your mind?"
      value={value}
      onChange={handle}
    />
  )
}


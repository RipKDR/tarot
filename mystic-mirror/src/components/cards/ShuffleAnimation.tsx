import { motion } from 'framer-motion'

interface ShuffleAnimationProps {
  active: boolean
}

export function ShuffleAnimation({ active }: ShuffleAnimationProps) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      animate={{ rotate: active ? 3 : 0 }}
      transition={{ duration: 0.6, repeat: active ? Infinity : 0, repeatType: 'reverse' }}
      className="panel"
      style={{ padding: 16, textAlign: 'center' }}
    >
      <div className="muted">Shuffling...</div>
      <div style={{ fontWeight: 600 }}>Tap draw to reveal your spread</div>
    </motion.div>
  )
}


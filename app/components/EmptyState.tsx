'use client'

import { motion } from 'framer-motion'

export function EmptyState() {
  const tips = [
    "Start with something tiny - even 'drink water' counts! 💧",
    "No task is too small. Progress is progress 🌱",
    "What's one thing that would make today a little better? ✨",
    "Remember: rest is productive too 😌",
    "You're here, and that's already something 💚"
  ]

  const randomTip = tips[Math.floor(Math.random() * tips.length)]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.1 }}
        className="text-6xl mb-4"
      >
        🌸
      </motion.div>
      <h3 className="text-xl font-medium text-[var(--text-primary)] mb-2">
        Your slate is clear
      </h3>
      <p className="text-[var(--text-secondary)] max-w-sm mx-auto">
        {randomTip}
      </p>
    </motion.div>
  )
}

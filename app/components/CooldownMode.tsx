'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BREATHING_PATTERN } from '@/lib/utils'
import { db } from '@/lib/db'
import toast from 'react-hot-toast'

interface CooldownModeProps {
  onExit: () => void
}

export function CooldownMode({ onExit }: CooldownModeProps) {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale')
  const [cycles, setCycles] = useState(0)
  const [showMicroActs, setShowMicroActs] = useState(false)

  useEffect(() => {
    let timer: NodeJS.Timeout

    const runBreathingCycle = () => {
      if (phase === 'inhale') {
        timer = setTimeout(() => setPhase('hold'), BREATHING_PATTERN.inhale)
      } else if (phase === 'hold') {
        timer = setTimeout(() => setPhase('exhale'), BREATHING_PATTERN.hold)
      } else {
        timer = setTimeout(() => {
          setPhase('inhale')
          setCycles(c => c + 1)
        }, BREATHING_PATTERN.exhale)
      }
    }

    runBreathingCycle()

    return () => clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (cycles >= 3) {
      setShowMicroActs(true)
    }
  }, [cycles])

  const microActs = [
    { id: 'water', emoji: '💧', text: 'Drink water' },
    { id: 'stretch', emoji: '🙆‍♀️', text: 'Stretch for 30s' },
    { id: 'window', emoji: '🪟', text: 'Look out window' },
    { id: 'breathe', emoji: '🌬️', text: 'Deep breath' },
    { id: 'smile', emoji: '😊', text: 'Smile' }
  ]

  const handleMicroAct = async (actId: string) => {
    // Save streak
    const settings = await db.settings.toArray()
    if (settings[0]) {
      await db.settings.update(settings[0].id!, {
        cooldownMode: false
      })
    }
    
    toast.success('Great job! Your streak is safe 🔥')
    onExit()
  }

  const phaseInstructions = {
    inhale: 'Breathe in...',
    hold: 'Hold...',
    exhale: 'Breathe out...'
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[var(--bg-primary)] z-50 flex items-center justify-center"
    >
      <div className="text-center max-w-lg mx-auto px-6">
        {/* Exit button */}
        <motion.button
          onClick={onExit}
          className="absolute top-6 right-6 p-3 rounded-full bg-[var(--bg-tertiary)] hover:bg-gray-200 dark:hover:bg-gray-700"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ✕
        </motion.button>

        {!showMicroActs ? (
          <>
            {/* Breathing circle */}
            <motion.div
              className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-calm-400 to-calm-600"
              animate={{
                scale: phase === 'inhale' ? 1.2 : phase === 'hold' ? 1.2 : 1,
                opacity: phase === 'hold' ? 0.8 : 1
              }}
              transition={{
                duration: phase === 'inhale' ? 4 : phase === 'hold' ? 7 : 8,
                ease: "easeInOut"
              }}
            />

            {/* Instructions */}
            <motion.h2 
              key={phase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-medium text-[var(--text-primary)] mb-4"
            >
              {phaseInstructions[phase]}
            </motion.h2>

            {/* Counter */}
            <p className="text-[var(--text-secondary)]">
              Cycle {cycles + 1} of 3
            </p>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-medium mb-2">Feeling better? 🌟</h2>
            <p className="text-[var(--text-secondary)] mb-8">
              Do one tiny thing to save your streak:
            </p>

            <div className="space-y-3">
              {microActs.map((act) => (
                <motion.button
                  key={act.id}
                  onClick={() => handleMicroAct(act.id)}
                  className="w-full p-4 bg-[var(--bg-secondary)] rounded-2xl flex items-center gap-3 hover:bg-calm-50 dark:hover:bg-calm-900 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-2xl">{act.emoji}</span>
                  <span className="text-lg">{act.text}</span>
                </motion.button>
              ))}
            </div>

            <button
              onClick={onExit}
              className="mt-6 text-[var(--text-secondary)] underline"
            >
              Skip for now
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

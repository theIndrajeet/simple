'use client'

import { motion } from 'framer-motion'
import { Streak } from '@/lib/db'

interface DailyThreeProps {
  streak?: Streak
  onComplete: (type: 'move' | 'hard' | 'admin') => void
}

export function DailyThree({ streak, onComplete }: DailyThreeProps) {
  const habits = [
    { 
      id: 'move' as const, 
      emoji: '🏃‍♀️', 
      label: 'Move',
      description: 'Any movement counts'
    },
    { 
      id: 'hard' as const, 
      emoji: '💪', 
      label: 'Hard thing',
      description: 'One challenging task'
    },
    { 
      id: 'admin' as const, 
      emoji: '📋', 
      label: 'Admin',
      description: 'Life maintenance'
    }
  ]

  return (
    <div className="mb-8">
      <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-3">
        Daily Three
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {habits.map((habit) => {
          const isCompleted = streak?.dailyThree[habit.id] || false
          
          return (
            <motion.button
              key={habit.id}
              onClick={() => !isCompleted && onComplete(habit.id)}
              disabled={isCompleted}
              className={`p-4 rounded-2xl border-2 transition-all ${
                isCompleted
                  ? 'bg-calm-50 dark:bg-calm-900 border-calm-500 cursor-default'
                  : 'bg-[var(--bg-secondary)] border-[var(--border)] hover:border-calm-500 hover:bg-calm-50 dark:hover:bg-calm-900'
              }`}
              whileHover={!isCompleted ? { scale: 1.05 } : {}}
              whileTap={!isCompleted ? { scale: 0.95 } : {}}
            >
              <div className="text-2xl mb-1">{habit.emoji}</div>
              <div className="text-sm font-medium">{habit.label}</div>
              {isCompleted && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-calm-500 mt-1"
                >
                  ✓
                </motion.div>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

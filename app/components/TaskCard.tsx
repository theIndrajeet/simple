'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Task } from '@/lib/db'
import { formatDate, getEnergyColor } from '@/lib/utils'

interface TaskCardProps {
  task: Task
  onComplete: () => void
  onDelete: () => void
}

export function TaskCard({ task, onComplete, onDelete }: TaskCardProps) {
  const [showActions, setShowActions] = useState(false)

  const categoryEmojis: Record<string, string> = {
    move: '🏃‍♀️',
    hard: '💪',
    admin: '📋',
    health: '💊',
    personal: '🌟',
    work: '💼'
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="card group"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <motion.button
          onClick={onComplete}
          className="mt-0.5 w-6 h-6 rounded-lg border-2 border-calm-500 flex items-center justify-center hover:bg-calm-50 dark:hover:bg-calm-900 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: task.completed ? 1 : 0 }}
            className="w-3 h-3 bg-calm-500 rounded"
          />
        </motion.button>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start gap-2">
            {task.category && (
              <span className="text-lg">{categoryEmojis[task.category] || '📌'}</span>
            )}
            <p className="text-[var(--text-primary)] leading-relaxed">{task.text}</p>
          </div>

          {/* Metadata */}
          <div className="flex items-center gap-4 mt-2 text-sm text-[var(--text-secondary)]">
            <span>{formatDate(task.createdAt)}</span>
            {task.energyLevel && (
              <span className={`flex items-center gap-1 ${getEnergyColor(task.energyLevel)}`}>
                <span className="text-xs">⚡</span>
                {task.energyLevel}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: showActions ? 1 : 0 }}
          className="flex gap-2"
        >
          <motion.button
            onClick={onDelete}
            className="p-1.5 rounded-lg hover:bg-warm-50 dark:hover:bg-warm-900 text-warm-500 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Delete task"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  )
}

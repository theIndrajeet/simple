'use client'

import { motion } from 'framer-motion'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

interface HeaderProps {
  streak: number
  onCooldownClick: () => void
}

export function Header({ streak, onCooldownClick }: HeaderProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-md border-b border-[var(--border)]">
      <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div 
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-calm-400 to-calm-600 rounded-xl" />
          <span className="font-semibold text-lg">Simple</span>
        </motion.div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Streak */}
          <motion.div 
            className="flex items-center gap-2 px-3 py-1.5 bg-[var(--bg-tertiary)] rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm">🔥</span>
            <span className="text-sm font-medium">{streak}</span>
          </motion.div>

          {/* Cooldown Mode */}
          <motion.button
            onClick={onCooldownClick}
            className="p-2 rounded-xl bg-[var(--bg-tertiary)] hover:bg-calm-100 dark:hover:bg-calm-900 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Cooldown Mode"
          >
            <span className="text-lg">🧘‍♀️</span>
          </motion.button>

          {/* Theme Toggle */}
          {mounted && (
            <motion.button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-xl bg-[var(--bg-tertiary)] hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Toggle theme"
            >
              <span className="text-lg">{theme === 'dark' ? '☀️' : '🌙'}</span>
            </motion.button>
          )}
        </div>
      </div>
    </header>
  )
}

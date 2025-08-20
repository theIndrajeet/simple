'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface MoodPickerProps {
  onSubmit: (mood: string, energy: 'low' | 'medium' | 'high') => void
  onClose?: () => void
}

export function MoodPicker({ onSubmit, onClose }: MoodPickerProps) {
  const [selectedMood, setSelectedMood] = useState('')
  const [selectedEnergy, setSelectedEnergy] = useState<'low' | 'medium' | 'high'>('medium')

  const moods = [
    { id: 'happy', emoji: '😊', label: 'Happy' },
    { id: 'calm', emoji: '😌', label: 'Calm' },
    { id: 'anxious', emoji: '😰', label: 'Anxious' },
    { id: 'sad', emoji: '😔', label: 'Sad' },
    { id: 'excited', emoji: '🎉', label: 'Excited' },
    { id: 'tired', emoji: '😴', label: 'Tired' },
    { id: 'frustrated', emoji: '😤', label: 'Frustrated' },
    { id: 'grateful', emoji: '🙏', label: 'Grateful' }
  ]

  const energyLevels = [
    { id: 'low' as const, emoji: '🔋', label: 'Low', color: 'warm' },
    { id: 'medium' as const, emoji: '⚡', label: 'Medium', color: 'joy' },
    { id: 'high' as const, emoji: '🚀', label: 'High', color: 'calm' }
  ]

  const handleSubmit = () => {
    if (selectedMood) {
      onSubmit(selectedMood, selectedEnergy)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="card mb-8"
    >
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          ✕
        </button>
      )}

      <h3 className="text-lg font-medium mb-4">How are you feeling?</h3>

      {/* Mood Grid */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {moods.map((mood) => (
          <motion.button
            key={mood.id}
            onClick={() => setSelectedMood(mood.id)}
            className={`p-3 rounded-xl transition-all ${
              selectedMood === mood.id
                ? 'bg-calm-100 dark:bg-calm-900 border-2 border-calm-500'
                : 'bg-[var(--bg-tertiary)] border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-2xl mb-1">{mood.emoji}</div>
            <div className="text-xs">{mood.label}</div>
          </motion.button>
        ))}
      </div>

      <h3 className="text-lg font-medium mb-4">Energy level?</h3>

      {/* Energy Levels */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {energyLevels.map((level) => (
          <motion.button
            key={level.id}
            onClick={() => setSelectedEnergy(level.id)}
            className={`p-4 rounded-xl transition-all ${
              selectedEnergy === level.id
                ? `bg-${level.color}-100 dark:bg-${level.color}-900 border-2 border-${level.color}-500`
                : 'bg-[var(--bg-tertiary)] border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-2xl mb-1">{level.emoji}</div>
            <div className="text-sm font-medium">{level.label}</div>
          </motion.button>
        ))}
      </div>

      {/* Submit */}
      <motion.button
        onClick={handleSubmit}
        disabled={!selectedMood}
        className="w-full btn-primary"
        whileHover={{ scale: selectedMood ? 1.02 : 1 }}
        whileTap={{ scale: selectedMood ? 0.98 : 1 }}
      >
        Set mood & energy
      </motion.button>
    </motion.div>
  )
}

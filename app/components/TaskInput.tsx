'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { db } from '@/lib/db'
import { isSpeechRecognitionSupported } from '@/lib/utils'
import toast from 'react-hot-toast'

interface TaskInputProps {
  energyLevel: 'low' | 'medium' | 'high'
}

export function TaskInput({ energyLevel }: TaskInputProps) {
  const [text, setText] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [category, setCategory] = useState<string>('')
  const inputRef = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (isSpeechRecognitionSupported()) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('')

        setText(transcript)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
        toast.error('Voice input error. Please try again.')
      }
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    try {
      await db.tasks.add({
        text: text.trim(),
        completed: false,
        createdAt: new Date(),
        energyLevel,
        category: category as any || undefined
      })

      setText('')
      setCategory('')
      toast.success('Task added!')
      inputRef.current?.focus()
    } catch (error) {
      toast.error('Failed to add task')
    }
  }

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast.error('Voice input not supported in your browser')
      return
    }

    if (isListening) {
      recognitionRef.current.stop()
    } else {
      setText('')
      recognitionRef.current.start()
      setIsListening(true)
    }
  }

  const quickCategories = [
    { id: 'move', emoji: '🏃‍♀️', label: 'Move' },
    { id: 'hard', emoji: '💪', label: 'Hard' },
    { id: 'admin', emoji: '📋', label: 'Admin' },
    { id: 'health', emoji: '💊', label: 'Health' }
  ]

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="relative">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={isListening ? "Listening..." : "Add a task..."}
          className="input pr-24"
          disabled={isListening}
        />
        
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
          {isSpeechRecognitionSupported() && (
            <motion.button
              type="button"
              onClick={toggleListening}
              className={`p-2 rounded-lg transition-colors ${
                isListening 
                  ? 'bg-warm-500 text-white' 
                  : 'bg-[var(--bg-tertiary)] hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isListening ? '🔴' : '🎤'}
            </motion.button>
          )}
          
          <motion.button
            type="submit"
            disabled={!text.trim()}
            className="px-4 py-2 bg-calm-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: text.trim() ? 1.05 : 1 }}
            whileTap={{ scale: text.trim() ? 0.95 : 1 }}
          >
            Add
          </motion.button>
        </div>
      </form>

      {/* Quick categories */}
      <div className="flex gap-2 flex-wrap">
        {quickCategories.map((cat) => (
          <motion.button
            key={cat.id}
            type="button"
            onClick={() => setCategory(category === cat.id ? '' : cat.id)}
            className={`px-3 py-1.5 rounded-full text-sm flex items-center gap-1.5 transition-colors ${
              category === cat.id
                ? 'bg-calm-500 text-white'
                : 'bg-[var(--bg-tertiary)] hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

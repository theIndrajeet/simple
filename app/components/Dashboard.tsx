'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, Task } from '@/lib/db'
import { getGreeting } from '@/lib/utils'
import { Header } from './Header'
import { TaskInput } from './TaskInput'
import { TaskCard } from './TaskCard'
import { EmptyState } from './EmptyState'
import { CooldownMode } from './CooldownMode'
import { DailyThree } from './DailyThree'
import { MoodPicker } from './MoodPicker'
import toast from 'react-hot-toast'

interface DashboardProps {
  isFirstTime: boolean
}

export function Dashboard({ isFirstTime }: DashboardProps) {
  const [cooldownMode, setCooldownMode] = useState(false)
  const [showMoodPicker, setShowMoodPicker] = useState(isFirstTime)
  const [currentMood, setCurrentMood] = useState<string>('')
  const [currentEnergy, setCurrentEnergy] = useState<'low' | 'medium' | 'high'>('medium')

  // Load active tasks
  const tasks = useLiveQuery(
    () => db.tasks.where('completed').equals(false).toArray(),
    []
  )

  // Load today's streak data
  const todayStreak = useLiveQuery(async () => {
    const today = new Date().toISOString().split('T')[0]
    return await db.streaks.where('date').equals(today).first()
  })

  // Load settings
  const settings = useLiveQuery(
    () => db.settings.toArray().then(s => s[0]),
    []
  )

  const greeting = getGreeting()

  const handleTaskComplete = async (taskId: number) => {
    try {
      await db.tasks.update(taskId, { 
        completed: true, 
        completedAt: new Date() 
      })
      
      // Update streak
      const today = new Date().toISOString().split('T')[0]
      const existingStreak = await db.streaks.where('date').equals(today).first()
      
      if (existingStreak) {
        await db.streaks.update(existingStreak.id!, {
          tasksCompleted: existingStreak.tasksCompleted + 1
        })
      } else {
        await db.streaks.add({
          date: today,
          tasksCompleted: 1,
          dailyThree: { move: false, hard: false, admin: false },
          mood: currentMood,
          energyLevel: currentEnergy
        })
      }

      toast.success('Nice work! 🎉')
    } catch (error) {
      toast.error('Failed to complete task')
    }
  }

  const handleTaskDelete = async (taskId: number) => {
    try {
      await db.tasks.delete(taskId)
      toast.success('Task removed')
    } catch (error) {
      toast.error('Failed to delete task')
    }
  }

  const handleMoodSubmit = (mood: string, energy: 'low' | 'medium' | 'high') => {
    setCurrentMood(mood)
    setCurrentEnergy(energy)
    setShowMoodPicker(false)
    toast.success(`Set to ${mood} mood with ${energy} energy`)
  }

  if (cooldownMode) {
    return <CooldownMode onExit={() => setCooldownMode(false)} />
  }

  return (
    <div className="min-h-screen pb-20">
      <Header 
        streak={settings?.currentStreak || 0}
        onCooldownClick={() => setCooldownMode(true)}
      />

      <main className="max-w-2xl mx-auto px-4 pt-20">
        {/* Greeting */}
        <motion.h1 
          className="text-3xl font-semibold mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {greeting}
        </motion.h1>

        {/* Mood Picker (first time or button) */}
        <AnimatePresence>
          {showMoodPicker && (
            <MoodPicker 
              onSubmit={handleMoodSubmit}
              onClose={() => setShowMoodPicker(false)}
            />
          )}
        </AnimatePresence>

        {/* Daily Three */}
        <DailyThree 
          streak={todayStreak}
          onComplete={async (type) => {
            const today = new Date().toISOString().split('T')[0]
            const existing = await db.streaks.where('date').equals(today).first()
            
            if (existing) {
              const update = { ...existing.dailyThree }
              update[type] = true
              await db.streaks.update(existing.id!, { dailyThree: update })
            } else {
              const dailyThree = { move: false, hard: false, admin: false }
              dailyThree[type] = true
              await db.streaks.add({
                date: today,
                tasksCompleted: 0,
                dailyThree,
                mood: currentMood,
                energyLevel: currentEnergy
              })
            }
            
            toast.success(`${type} task done! 💪`)
          }}
        />

        {/* Task Input */}
        <TaskInput energyLevel={currentEnergy} />

        {/* Tasks List */}
        <div className="mt-8 space-y-4">
          {tasks && tasks.length > 0 ? (
            <AnimatePresence mode="popLayout">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onComplete={() => handleTaskComplete(task.id!)}
                  onDelete={() => handleTaskDelete(task.id!)}
                />
              ))}
            </AnimatePresence>
          ) : (
            <EmptyState />
          )}
        </div>

        {/* Mood button (if not showing picker) */}
        {!showMoodPicker && (
          <motion.button
            className="fixed bottom-6 right-6 p-4 bg-calm-500 text-white rounded-full shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowMoodPicker(true)}
          >
            💭
          </motion.button>
        )}
      </main>
    </div>
  )
}

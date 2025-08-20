'use client'

import { useEffect, useState } from 'react'
import { Dashboard } from './components/Dashboard'
import { initializeSettings, db } from '@/lib/db'
import { requestNotificationPermission } from '@/lib/notifications'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [isFirstTime, setIsFirstTime] = useState(false)

  useEffect(() => {
    async function init() {
      try {
        // Initialize database
        await initializeSettings()
        
        // Check if first time user
        const tasks = await db.tasks.count()
        if (tasks === 0) {
          setIsFirstTime(true)
        }

        // Request notification permission (non-blocking)
        requestNotificationPermission()
        
        setIsLoading(false)
      } catch (error) {
        console.error('Failed to initialize:', error)
        setIsLoading(false)
      }
    }

    init()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-2xl text-calm-500">
          Loading Simple...
        </div>
      </div>
    )
  }

  return <Dashboard isFirstTime={isFirstTime} />
}

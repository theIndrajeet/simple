import Dexie, { Table } from 'dexie'

export interface Task {
  id?: number
  text: string
  completed: boolean
  createdAt: Date
  completedAt?: Date
  dueDate?: Date
  reminderTime?: Date
  energyLevel?: 'low' | 'medium' | 'high'
  category?: 'move' | 'hard' | 'admin' | 'personal' | 'work' | 'health'
  mood?: string
  notificationId?: string
  recurring?: 'daily' | 'weekly' | 'monthly' | null
}

export interface Streak {
  id?: number
  date: string // YYYY-MM-DD
  tasksCompleted: number
  dailyThree: {
    move: boolean
    hard: boolean
    admin: boolean
  }
  mood?: string
  energyLevel?: 'low' | 'medium' | 'high'
}

export interface UserSettings {
  id?: number
  theme: 'light' | 'dark' | 'system'
  notificationsEnabled: boolean
  quietHours: {
    start: string // HH:MM
    end: string // HH:MM
  }
  graceDaysRemaining: number
  currentStreak: number
  bestStreak: number
  lastActiveDate: string // YYYY-MM-DD
  cooldownMode: boolean
  panicMode: boolean
}

export class SimpleDB extends Dexie {
  tasks!: Table<Task>
  streaks!: Table<Streak>
  settings!: Table<UserSettings>

  constructor() {
    super('SimpleDB')
    
    this.version(1).stores({
      tasks: '++id, completed, dueDate, category, createdAt',
      streaks: '++id, date',
      settings: '++id'
    })
  }
}

export const db = new SimpleDB()

// Initialize default settings
export async function initializeSettings() {
  const settings = await db.settings.toArray()
  if (settings.length === 0) {
    await db.settings.add({
      theme: 'system',
      notificationsEnabled: false,
      quietHours: { start: '22:00', end: '08:00' },
      graceDaysRemaining: 2,
      currentStreak: 0,
      bestStreak: 0,
      lastActiveDate: new Date().toISOString().split('T')[0],
      cooldownMode: false,
      panicMode: false
    })
  }
}

// Helper functions
export async function getTodaysTasks() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  return await db.tasks
    .where('createdAt')
    .between(today, tomorrow)
    .or('recurring')
    .notEqual(null)
    .toArray()
}

export async function getActiveTasks() {
  return await db.tasks
    .where('completed')
    .equals(false)
    .limit(20) // Soft limit for display
    .toArray()
}

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  const now = new Date()
  const diffInMs = now.getTime() - date.getTime()
  const diffInMins = Math.floor(diffInMs / 60000)
  const diffInHours = Math.floor(diffInMs / 3600000)
  const diffInDays = Math.floor(diffInMs / 86400000)

  if (diffInMins < 1) return 'just now'
  if (diffInMins < 60) return `${diffInMins}m ago`
  if (diffInHours < 24) return `${diffInHours}h ago`
  if (diffInDays < 7) return `${diffInDays}d ago`
  
  return date.toLocaleDateString()
}

export function getTimeOfDay(): 'morning' | 'afternoon' | 'evening' | 'night' {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 17) return 'afternoon'
  if (hour >= 17 && hour < 21) return 'evening'
  return 'night'
}

export function getGreeting(): string {
  const timeOfDay = getTimeOfDay()
  const greetings = {
    morning: ['Good morning! ☀️', 'Rise and shine! 🌅', 'Morning! 🌻'],
    afternoon: ['Good afternoon! ☁️', 'Hey there! 👋', 'Afternoon! 🌤'],
    evening: ['Good evening! 🌙', 'Evening! ✨', 'Hey! 🌆'],
    night: ['Still up? 🌃', 'Night owl? 🦉', 'Late night! 🌌']
  }
  
  const options = greetings[timeOfDay]
  return options[Math.floor(Math.random() * options.length)]
}

export function getMoodEmoji(mood: string): string {
  const moods: Record<string, string> = {
    happy: '😊',
    sad: '😔',
    anxious: '😰',
    calm: '😌',
    energetic: '⚡',
    tired: '😴',
    frustrated: '😤',
    grateful: '🙏',
    neutral: '😐',
    excited: '🎉'
  }
  
  return moods[mood] || '💭'
}

export function getEnergyColor(level: 'low' | 'medium' | 'high'): string {
  const colors = {
    low: 'text-warm-500',
    medium: 'text-joy-500',
    high: 'text-calm-500'
  }
  
  return colors[level]
}

export function getEnergyLabel(level: 'low' | 'medium' | 'high'): string {
  const labels = {
    low: 'Low energy',
    medium: 'Medium energy',
    high: 'High energy'
  }
  
  return labels[level]
}

// Voice input helpers
export function isSpeechRecognitionSupported(): boolean {
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window
}

// Breathing exercise timings
export const BREATHING_PATTERN = {
  inhale: 4000, // 4 seconds
  hold: 7000,   // 7 seconds
  exhale: 8000  // 8 seconds
}

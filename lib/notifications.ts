import { Task } from './db'

export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications')
    return false
  }

  if (Notification.permission === 'granted') {
    return true
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission()
    return permission === 'granted'
  }

  return false
}

export async function scheduleNotification(task: Task) {
  if (!task.reminderTime || !('serviceWorker' in navigator)) {
    return
  }

  const hasPermission = await requestNotificationPermission()
  if (!hasPermission) {
    return
  }

  try {
    const registration = await navigator.serviceWorker.ready
    
    // Calculate delay
    const now = new Date().getTime()
    const reminderTime = new Date(task.reminderTime).getTime()
    const delay = reminderTime - now

    if (delay <= 0) {
      // Show immediately if time has passed
      showNotification(task)
    } else {
      // Schedule for later
      setTimeout(() => showNotification(task), delay)
    }
  } catch (error) {
    console.error('Failed to schedule notification:', error)
  }
}

export async function showNotification(task: Task) {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return
  }

  const registration = await navigator.serviceWorker.ready

  const options: NotificationOptions = {
    body: getNotificationBody(task),
    icon: '/icon-192x192.png',
    badge: '/icon-72x72.png',
    tag: `task-${task.id}`,
    requireInteraction: false,
    actions: [
      { action: 'complete', title: '✓ Done' },
      { action: 'snooze', title: '⏰ Snooze 15min' }
    ],
    data: { taskId: task.id },
    vibrate: [200, 100, 200]
  }

  await registration.showNotification(
    getNotificationTitle(task),
    options
  )
}

function getNotificationTitle(task: Task): string {
  const greetings = [
    'Hey there! 🌱',
    'Gentle reminder 💫',
    'When you\'re ready 🌸',
    'No pressure! ☁️'
  ]
  
  const greeting = greetings[Math.floor(Math.random() * greetings.length)]
  return greeting
}

function getNotificationBody(task: Task): string {
  const messages = {
    health: `Time for: ${task.text} 💊`,
    move: `How about: ${task.text}? 🏃‍♀️`,
    hard: `You've got this: ${task.text} 💪`,
    admin: `Quick task: ${task.text} 📋`,
    default: task.text
  }

  return messages[task.category as keyof typeof messages] || messages.default
}

export function setupBackgroundSync() {
  if ('serviceWorker' in navigator && 'SyncManager' in window) {
    navigator.serviceWorker.ready.then((registration) => {
      return (registration as any).sync.register('check-reminders')
    }).catch((err) => {
      console.log('Background sync registration failed:', err)
    })
  }
}

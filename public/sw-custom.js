// Custom service worker for Simple app
self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activating.');
  event.waitUntil(clients.claim());
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'complete') {
    // Handle task completion
    clients.openWindow('/?action=complete&taskId=' + event.notification.data.taskId);
  } else if (event.action === 'snooze') {
    // Handle snooze - reschedule for 15 minutes
    const snoozeTime = new Date(Date.now() + 15 * 60 * 1000);
    // Store snooze request to handle when app opens
    clients.openWindow('/?action=snooze&taskId=' + event.notification.data.taskId);
  } else {
    // Just open the app
    clients.openWindow('/');
  }
});

// Background sync for checking reminders
self.addEventListener('sync', async (event) => {
  if (event.tag === 'check-reminders') {
    event.waitUntil(checkAndNotifyReminders());
  }
});

async function checkAndNotifyReminders() {
  // This will be called periodically to check for due reminders
  // The actual implementation will depend on how we store reminders
  console.log('Checking for due reminders...');
}

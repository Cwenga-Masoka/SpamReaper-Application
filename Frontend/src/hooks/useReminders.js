import { useCallback, useEffect, useState } from 'react'
import { NOTIFICATION_PERMISSION, REMINDER_NOTIFICATION } from '../constants/reminders'
import { fetchReminders } from '../services/api'
import {
  getNotificationPermission,
  requestNotificationPermission,
  showNotification,
} from '../utils/browserNotifications'
import { hasRemindedToday, markRemindedToday } from '../utils/reminderSchedule'
import { formatReminderBody } from '../utils/reminderText'

export function useReminders() {
  const [permission, setPermission] = useState(getNotificationPermission)

  useEffect(() => {
    if (permission !== NOTIFICATION_PERMISSION.GRANTED || hasRemindedToday()) {
      return undefined
    }

    let isCancelled = false

    async function remind() {
      try {
        const reminder = await fetchReminders()
        if (isCancelled || reminder.emails.length === 0) {
          return
        }
        showNotification(
          REMINDER_NOTIFICATION.TITLE,
          formatReminderBody(reminder),
          REMINDER_NOTIFICATION.TAG,
        )
        markRemindedToday()
      } catch {
        // Reminders are optional, so a failed check stays quiet.
      }
    }

    remind()
    return () => {
      isCancelled = true
    }
  }, [permission])

  const enableReminders = useCallback(async () => {
    setPermission(await requestNotificationPermission())
  }, [])

  return { permission, enableReminders }
}
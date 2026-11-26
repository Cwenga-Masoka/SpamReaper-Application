import { LAST_REMINDER_DATE_KEY, REMINDER_DATE_LOCALE } from '../constants/reminders'

const getTodayKey = () => new Date().toLocaleDateString(REMINDER_DATE_LOCALE)

export function hasRemindedToday() {
  try {
    return localStorage.getItem(LAST_REMINDER_DATE_KEY) === getTodayKey()
  } catch {
    return false
  }
}

export function markRemindedToday() {
  try {
    localStorage.setItem(LAST_REMINDER_DATE_KEY, getTodayKey())
  } catch {
    // Remembering the day is only a convenience, so a failure is fine.
  }
}
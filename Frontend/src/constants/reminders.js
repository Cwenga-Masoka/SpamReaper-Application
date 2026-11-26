export const NOTIFICATION_API_NAME = 'Notification'

export const NOTIFICATION_PERMISSION = Object.freeze({
  GRANTED: 'granted',
  DENIED: 'denied',
  DEFAULT: 'default',
  UNSUPPORTED: 'unsupported',
})

export const REMINDER_NOTIFICATION = Object.freeze({
  TITLE: 'SpamReaper reminder',
  TAG: 'spamreaper-reminder',
})

export const REMINDER_BODY = Object.freeze({
  DELETION_NOTICE: 'will be deleted tomorrow.',
  MORE_PREFIX: '...and',
  MORE_SUFFIX: 'more',
})

export const REMINDER_EMAIL_LABEL = Object.freeze({
  SINGULAR: 'email',
  PLURAL: 'emails',
})

export const ENABLE_REMINDERS_ACTION = Object.freeze({
  label: 'Turn on reminders',
  iconName: 'notifications_active',
})

export const LAST_REMINDER_DATE_KEY = 'spamreaper.lastReminderDate'
export const REMINDER_DATE_LOCALE = 'en-CA'
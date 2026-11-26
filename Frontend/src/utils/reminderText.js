import { REMINDER_BODY, REMINDER_EMAIL_LABEL } from '../constants/reminders'
import { pluralize } from './pluralize'

export function formatReminderBody({ emails, maxPreviews }) {
  const emailLabel = pluralize(
    emails.length,
    REMINDER_EMAIL_LABEL.SINGULAR,
    REMINDER_EMAIL_LABEL.PLURAL,
  )
  const header = `${emails.length} ${emailLabel} ${REMINDER_BODY.DELETION_NOTICE}`

  const previewLines = emails
    .slice(0, maxPreviews)
    .map(({ senderName, subject }) => `${senderName}: ${subject}`)

  const hiddenCount = emails.length - previewLines.length
  const moreLines =
    hiddenCount > 0
      ? [`${REMINDER_BODY.MORE_PREFIX} ${hiddenCount} ${REMINDER_BODY.MORE_SUFFIX}`]
      : []

  return [header, ...previewLines, ...moreLines].join('\n')
}
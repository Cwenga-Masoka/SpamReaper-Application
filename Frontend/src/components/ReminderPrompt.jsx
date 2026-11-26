import ActionButton from './ActionButton'
import { BUTTON_SIZE } from '../constants/buttons'
import { ENABLE_REMINDERS_ACTION, NOTIFICATION_PERMISSION } from '../constants/reminders'

function ReminderPrompt({ permission, onEnable }) {
  if (permission !== NOTIFICATION_PERMISSION.DEFAULT) {
    return null
  }

  return (
    <ActionButton
      {...ENABLE_REMINDERS_ACTION}
      size={BUTTON_SIZE.COMPACT}
      onClick={onEnable}
    />
  )
}

export default ReminderPrompt
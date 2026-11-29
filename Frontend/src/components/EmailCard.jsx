import ActionButton from './ActionButton'
import DaysLeftBadge from './DaysLeftBadge'
import EmailSummary from './EmailSummary'
import SenderInfo from './SenderInfo'
import { BUTTON_VARIANT } from '../constants/buttons'
import { CARD_BASE_CLASSES } from '../constants/card'
import {
  KEEP_ACTION,
  SELECT_EMAIL_LABEL_PREFIX,
  TRASH_ACTION,
} from '../constants/emailCard'
import { URGENCY_BORDER_CLASS } from '../constants/urgency'
import { getUrgency } from '../utils/urgency'

function EmailCard({ email, isSelected, onToggleSelect, onKeep, onTrash }) {
  const { id, senderName, senderAddress, subject, preview, daysLeft } = email
  const urgency = getUrgency(daysLeft)

  return (
    <article className={`${CARD_BASE_CLASSES} ${URGENCY_BORDER_CLASS[urgency]}`}>
      <div className="flex items-center gap-7">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(id)}
          aria-label={`${SELECT_EMAIL_LABEL_PREFIX} ${senderName}`}
          className="h-5 w-5 shrink-0 cursor-pointer accent-primary"
        />
        <SenderInfo name={senderName} address={senderAddress} urgency={urgency} />
      </div>

      <EmailSummary subject={subject} preview={preview} />

      <DaysLeftBadge daysLeft={daysLeft} urgency={urgency} />

      <div className="grid grid-cols-2 gap-4">
        <ActionButton {...KEEP_ACTION} onClick={() => onKeep(id)} />
        <ActionButton
          {...TRASH_ACTION}
          variant={BUTTON_VARIANT.DANGER}
          onClick={() => onTrash(id)}
        />
      </div>
    </article>
  )
}

export default EmailCard
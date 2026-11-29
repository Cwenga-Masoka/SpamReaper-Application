import Badge from './Badge'
import EmailSummary from './EmailSummary'
import SenderInfo from './SenderInfo'
import { CARD_BASE_CLASSES } from '../constants/card'
import { URGENCY_BORDER_CLASS } from '../constants/urgency'
import { formatActionedOn } from '../utils/dateText'
import { getHistoryBadge, getHistoryTag } from '../utils/historyDisplay'
import { getHistoryUrgency } from '../utils/historyUrgency'

function HistoryCard({ item }) {
  const { senderName, senderAddress, subject, preview, actionedOn } = item
  const urgency = getHistoryUrgency(item)
  const statusBadge = getHistoryBadge(item, urgency)
  const tag = getHistoryTag(item, urgency)

  return (
    <article className={`${CARD_BASE_CLASSES} ${URGENCY_BORDER_CLASS[urgency]}`}>
      <div className="flex items-center justify-between gap-2">
        <SenderInfo name={senderName} address={senderAddress} urgency={urgency} />
        <Badge {...statusBadge} />
      </div>

      <EmailSummary subject={subject} preview={preview} />

      <div className="flex items-center gap-3 border-t border-outline-variant/20 pt-5">
        <Badge iconName={tag.iconName} text={tag.label} className={tag.className} />
        <span className="text-sm text-outline">{formatActionedOn(actionedOn)}</span>
      </div>
    </article>
  )
}

export default HistoryCard
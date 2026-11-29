import { HISTORY_ACTION, KEPT_URGENCY } from '../constants/history'
import { getPurgeUrgency } from './urgency'

export function getHistoryUrgency({ action, daysUntilPermanent }) {
  return action === HISTORY_ACTION.DELETED
    ? getPurgeUrgency(daysUntilPermanent)
    : KEPT_URGENCY
}
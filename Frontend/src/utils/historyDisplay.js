import { DAYS_LEFT_ICON } from '../constants/emailCard'
import { HISTORY_ACTION, HISTORY_TAG, KEPT_STATUS_BADGE } from '../constants/history'
import { URGENCY, URGENCY_BADGE_CLASS } from '../constants/urgency'
import { formatDaysLeft } from './emailText'

export function getHistoryBadge({ action, daysUntilPermanent }, urgency) {
  if (action === HISTORY_ACTION.KEPT) {
    return KEPT_STATUS_BADGE
  }

  return {
    iconName: DAYS_LEFT_ICON,
    text: formatDaysLeft(daysUntilPermanent),
    className: URGENCY_BADGE_CLASS[urgency],
  }
}

export function getHistoryTag({ action }, urgency) {
  if (action === HISTORY_ACTION.KEPT) {
    return HISTORY_TAG.KEPT
  }

  return urgency === URGENCY.URGENT ? HISTORY_TAG.PURGING_SOON : HISTORY_TAG.TRASHED
}
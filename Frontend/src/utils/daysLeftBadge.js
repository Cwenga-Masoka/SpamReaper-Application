import { DAYS_LEFT_ICON } from '../constants/emailCard'
import { URGENCY_BADGE_CLASS } from '../constants/urgency'
import { formatDaysLeft } from './emailText'

export function getDaysLeftBadge(daysLeft, urgency) {
  return {
    iconName: DAYS_LEFT_ICON,
    text: formatDaysLeft(daysLeft),
    className: URGENCY_BADGE_CLASS[urgency],
  }
}
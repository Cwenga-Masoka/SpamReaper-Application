import {
  PURGE_SOON_MAX_DAYS_LEFT,
  PURGE_URGENT_MAX_DAYS_LEFT,
  SOON_MAX_DAYS_LEFT,
  URGENCY,
  URGENT_MAX_DAYS_LEFT,
} from '../constants/urgency'

function classifyDaysLeft(daysLeft, urgentMaxDays, soonMaxDays) {
  if (daysLeft <= urgentMaxDays) {
    return URGENCY.URGENT
  }
  if (daysLeft <= soonMaxDays) {
    return URGENCY.SOON
  }
  return URGENCY.LATER
}

export const getUrgency = (daysLeft) =>
  classifyDaysLeft(daysLeft, URGENT_MAX_DAYS_LEFT, SOON_MAX_DAYS_LEFT)

export const getPurgeUrgency = (daysUntilPermanent) =>
  classifyDaysLeft(daysUntilPermanent, PURGE_URGENT_MAX_DAYS_LEFT, PURGE_SOON_MAX_DAYS_LEFT)
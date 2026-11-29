import Badge from './Badge'
import { getDaysLeftBadge } from '../utils/daysLeftBadge'

function DaysLeftBadge({ daysLeft, urgency }) {
  return <Badge {...getDaysLeftBadge(daysLeft, urgency)} />
}

export default DaysLeftBadge
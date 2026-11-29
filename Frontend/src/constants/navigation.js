import { ROUTE_PATH } from './routes'

export const NAV_ITEMS = Object.freeze([
  Object.freeze({ path: ROUTE_PATH.REVIEW, label: 'Review', iconName: 'shield_with_heart' }),
  Object.freeze({ path: ROUTE_PATH.HISTORY, label: 'History', iconName: 'history' }),
])

export const NAV_LABEL = 'Main navigation'
import { URGENCY } from './urgency'

export const NO_HISTORY_ITEMS = Object.freeze([])

export const HISTORY_ACTION = Object.freeze({
  DELETED: 'deleted',
  KEPT: 'kept',
})

export const KEPT_URGENCY = URGENCY.LATER

const TRASHED_TAG_CLASS = 'bg-tertiary-fixed text-tertiary-dark'
const KEPT_TAG_CLASS = 'bg-primary-fixed text-on-primary-fixed'

export const KEPT_STATUS_BADGE = Object.freeze({
  iconName: 'shield',
  text: 'Safe in Inbox',
  className: KEPT_TAG_CLASS,
})

export const HISTORY_TAG = Object.freeze({
  TRASHED: Object.freeze({
    label: 'Trashed',
    iconName: 'delete_sweep',
    className: TRASHED_TAG_CLASS,
  }),
  PURGING_SOON: Object.freeze({
    label: 'Purging soon',
    iconName: 'timer',
    className: TRASHED_TAG_CLASS,
  }),
  KEPT: Object.freeze({
    label: 'Kept Safe',
    iconName: 'verified',
    className: KEPT_TAG_CLASS,
  }),
})
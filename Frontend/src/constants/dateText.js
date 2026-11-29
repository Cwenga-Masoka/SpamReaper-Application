export const DATE_LOCALE = 'en-US'
export const MS_PER_DAY = 24 * 60 * 60 * 1000
export const MONTH_INDEX_OFFSET = 1
export const TODAY_DAYS_AGO = 0
export const YESTERDAY_DAYS_AGO = 1

export const RELATIVE_DAY_LABEL = Object.freeze({
  TODAY: 'Today',
  YESTERDAY: 'Yesterday',
})

export const SHORT_DATE_FORMAT = Object.freeze({ month: 'short', day: 'numeric' })
export const SHORT_DATE_WITH_YEAR_FORMAT = Object.freeze({
  ...SHORT_DATE_FORMAT,
  year: 'numeric',
})
import {
    DATE_LOCALE,
    MONTH_INDEX_OFFSET,
    MS_PER_DAY,
    RELATIVE_DAY_LABEL,
    SHORT_DATE_FORMAT,
    SHORT_DATE_WITH_YEAR_FORMAT,
    TODAY_DAYS_AGO,
    YESTERDAY_DAYS_AGO,
  } from '../constants/dateText'
  
  function parseLocalDate(isoDate) {
    const [year, month, day] = isoDate.split('-').map(Number)
    return new Date(year, month - MONTH_INDEX_OFFSET, day)
  }
  
  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate())
  }
  
  function daysBetween(earlier, later) {
    return Math.round((later - earlier) / MS_PER_DAY)
  }
  
  export function formatActionedOn(isoDate, now = new Date()) {
    const actionDate = parseLocalDate(isoDate)
    const daysAgo = daysBetween(actionDate, startOfDay(now))
  
    if (daysAgo <= TODAY_DAYS_AGO) {
      return RELATIVE_DAY_LABEL.TODAY
    }
    if (daysAgo === YESTERDAY_DAYS_AGO) {
      return RELATIVE_DAY_LABEL.YESTERDAY
    }
  
    const isThisYear = actionDate.getFullYear() === now.getFullYear()
    const format = isThisYear ? SHORT_DATE_FORMAT : SHORT_DATE_WITH_YEAR_FORMAT
    return actionDate.toLocaleDateString(DATE_LOCALE, format)
  }
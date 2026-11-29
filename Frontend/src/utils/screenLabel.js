import { NAV_ITEMS } from '../constants/navigation'

const NO_SCREEN_LABEL = ''

export function getScreenLabel(pathname) {
  return NAV_ITEMS.find(({ path }) => path === pathname)?.label ?? NO_SCREEN_LABEL
}
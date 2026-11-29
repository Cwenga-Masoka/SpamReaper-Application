import { NavLink } from 'react-router-dom'
import Icon from './Icon'
import { NAV_ITEMS, NAV_LABEL } from '../constants/navigation'

const NAV_CLASSES =
  'fixed inset-x-0 bottom-0 z-50 bg-surface/90 pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-8px_24px_-4px_rgba(70,115,78,0.06)] backdrop-blur-xl'
const ITEM_BASE_CLASSES =
  'flex h-14 min-w-16 flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-bold tracking-wide transition-all'
const ACTIVE_ITEM_CLASSES = 'bg-primary-fixed/50 text-primary'
const INACTIVE_ITEM_CLASSES = 'text-on-surface-variant hover:text-on-surface'

const getItemClasses = ({ isActive }) =>
  `${ITEM_BASE_CLASSES} ${isActive ? ACTIVE_ITEM_CLASSES : INACTIVE_ITEM_CLASSES}`

function BottomNav() {
  return (
    <nav aria-label={NAV_LABEL} className={NAV_CLASSES}>
      <div className="flex h-20 items-center justify-around px-2">
        {NAV_ITEMS.map(({ path, label, iconName }) => (
          <NavLink key={path} to={path} end className={getItemClasses}>
            <Icon name={iconName} className="text-2xl" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default BottomNav
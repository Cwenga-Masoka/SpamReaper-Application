import Icon from './Icon'

const BASE_CLASSES =
  'flex w-fit shrink-0 items-center gap-1.5 rounded-full px-5 py-1.5 text-[16px] font-semibold'

function Badge({ iconName, text, className = '' }) {
  return (
    <span className={`${BASE_CLASSES} ${className}`}>
      <Icon name={iconName} className="text-xl" />
      {text}
    </span>
  )
}

export default Badge
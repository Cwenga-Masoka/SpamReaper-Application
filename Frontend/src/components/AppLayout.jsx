import { Outlet, useLocation } from 'react-router-dom'
import BottomNav from './BottomNav'
import Header from './Header'
import Toast from './Toast'
import { useReminders } from '../hooks/useReminders'
import { useToast } from '../hooks/useToast'
import { getScreenLabel } from '../utils/screenLabel'

const PAGE_CLASSES =
  'flex min-h-screen flex-col gap-4 bg-surface p-4 pb-28 pt-32 font-sans text-on-surface'

function AppLayout({ user }) {
  const { pathname } = useLocation()
  const { toastProps, showToast } = useToast()
  const reminders = useReminders()

  return (
    <>
      <Header
        userName={user.name}
        avatarUrl={user.avatarUrl}
        screenLabel={getScreenLabel(pathname)}
      />
      <main className={PAGE_CLASSES}>
        <Outlet context={{ showToast, reminders }} />
      </main>
      <Toast {...toastProps} />
      <BottomNav />
    </>
  )
}

export default AppLayout
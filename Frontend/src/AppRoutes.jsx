import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import { ROUTE_PATH, UNKNOWN_ROUTE_PATH } from './constants/routes'
import HistoryScreen from './screens/HistoryScreen'
import HomeScreen from './screens/HomeScreen'

function AppRoutes({ user, onNotLoggedIn }) {
  return (
    <Routes>
      <Route element={<AppLayout user={user} />}>
        <Route
          path={ROUTE_PATH.REVIEW}
          element={<HomeScreen user={user} onNotLoggedIn={onNotLoggedIn} />}
        />
        <Route path={ROUTE_PATH.HISTORY} element={<HistoryScreen />} />
      </Route>
      <Route
        path={UNKNOWN_ROUTE_PATH}
        element={<Navigate to={ROUTE_PATH.REVIEW} replace />}
      />
    </Routes>
  )
}

export default AppRoutes
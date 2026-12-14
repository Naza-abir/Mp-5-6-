import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/auth-context'

function Loading() {
  return <p className="py-16 text-center text-muted-foreground">Checking your session…</p>
}

// /dashboard and /notes: signed in, verified and ac.bd only.
export function ProtectedRoute() {
  const { loading, isAllowed } = useAuth()
  const location = useLocation()

  if (loading) return <Loading />
  if (!isAllowed) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}

// /login and /register: a signed-in user is sent on to the workspace.
export function GuestRoute() {
  const { loading, isAllowed } = useAuth()
  const location = useLocation()

  if (loading) return <Loading />
  if (isAllowed) return <Navigate to={location.state?.from ?? '/dashboard'} replace />
  return <Outlet />
}

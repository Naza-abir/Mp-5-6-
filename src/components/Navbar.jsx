import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'
import { cn } from '@/lib/utils'

const PUBLIC_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/login', label: 'Sign in' },
  { to: '/register', label: 'Register' },
]

const PRIVATE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/notes', label: 'My Notes' },
]

// NavLink tells us which page is active.
function linkClass({ isActive }) {
  return cn(
    'rounded-md px-3 py-2 text-sm font-medium',
    isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted',
  )
}

export function Navbar() {
  const { user, isAllowed, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const links = isAllowed ? PRIVATE_LINKS : PUBLIC_LINKS

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 px-4 py-3">
        <Link to="/" className="text-lg font-bold text-primary">
          Campus Workspace
        </Link>

        <Button
          variant="outline"
          size="sm"
          className="ml-auto md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </Button>

        <div
          className={cn(
            'w-full flex-col gap-3 pt-3 md:ml-auto md:flex md:w-auto md:flex-row md:items-center md:pt-0',
            open ? 'flex' : 'hidden',
          )}
        >
          <nav aria-label="Main" className="flex flex-col gap-1 md:flex-row">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end className={linkClass} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {isAllowed && (
            <div className="flex flex-col gap-2 border-t border-border pt-3 md:flex-row md:items-center md:border-l md:border-t-0 md:pl-3 md:pt-0">
              <span className="max-w-56 truncate text-sm text-muted-foreground" title={user.email}>
                {user.email}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setOpen(false)
                  logout()
                }}
              >
                Sign out
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

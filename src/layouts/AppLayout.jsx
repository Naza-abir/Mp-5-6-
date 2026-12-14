import { Outlet } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'

export function AppLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-8">
        <Outlet />
      </main>
      <footer className="border-t border-border py-4 text-center text-sm text-muted-foreground">
        Campus Workspace · CSE-2340 Software Development I
      </footer>
    </div>
  )
}

import { useState } from 'react'
import type { ReactNode } from 'react'
import { Header } from './Header'
import { MobileNav } from './MobileNav'
import { Sidebar } from './Sidebar'

export type AppShellProps = {
  children: ReactNode
  /** Forwarded to Header */
  title?: string
  /** Optional sidebar slot — Step 8 will pass the real Sidebar here */
  sidebar?: ReactNode
}

/**
 * Shared frame for all /dashboard routes: header, optional sidebar region, main slot.
 */
export function AppShell({ children, title, sidebar }: AppShellProps) {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <div className={`dash-shell flex min-h-screen flex-col bg-slate-50 text-slate-900${navOpen ? ' nav-open' : ''}`}>
      <Header
        title={title}
        navOpen={navOpen}
        onToggleNav={() => setNavOpen((open) => !open)}
      />

      <div className="dash-nav border-b border-slate-200 bg-white px-4 py-2 md:hidden">
        <MobileNav />
      </div>

      <div className="flex min-h-0 flex-1">
        {sidebar ? (
          <aside
            id="dashboard-sidebar"
            className="dash-sidebar hidden w-60 shrink-0 border-r border-slate-200 bg-white md:block"
          >
            {sidebar}
          </aside>
        ) : (
          <Sidebar />
        )}

        <main className="dash-content min-w-0 flex-1 p-4 md:p-6" id="main-content">
          {children}
        </main>
      </div>
    </div>
  )
}

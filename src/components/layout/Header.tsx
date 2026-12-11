// src/components/layout/Header.tsx
import type { ReactNode } from 'react'
import { useRouterState } from '@tanstack/react-router';
import { getPageTitle } from './navConfig';

type HeaderProps = {
  title?: string
  children?: ReactNode
}

/** Top bar: page title + optional actions / user slot. */
export function Header({ title = 'Investor Dashboard', children }: HeaderProps) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  return (
    <header className="dashboard-header">
      <h1 className="header-title">{getPageTitle(pathname)}</h1>
      <div className="header-actions">{children}</div>
    </header>
  )
}
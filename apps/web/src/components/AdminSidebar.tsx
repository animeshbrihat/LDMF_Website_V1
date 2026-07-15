'use client'

import { useState } from 'react'
import { cn } from '@ldmf/ui'

const NAV = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: '📊' },
  { label: 'News / Updates', href: '/admin/dashboard/news', icon: '📰' },
  { label: 'Courses', href: '/admin/dashboard/courses', icon: '📚' },
  { label: 'Activities', href: '/admin/dashboard/activities', icon: '🏕️' },
  { label: 'Gallery', href: '/admin/dashboard/gallery', icon: '🖼️' },
  { label: 'Events', href: '/admin/dashboard/events', icon: '📅' },
  { label: 'Highlights', href: '/admin/dashboard/highlights', icon: '⭐' },
  { label: 'Home Editor', href: '/admin/dashboard/home-editor', icon: '✏️' },
  { label: 'Donations', href: '/admin/dashboard/donations', icon: '💰' },
  { label: 'Volunteers', href: '/admin/dashboard/volunteers', icon: '🤝' },
  { label: 'Contact', href: '/admin/dashboard/contact', icon: '✉️' },
  { label: 'Settings', href: '/admin/dashboard/settings', icon: '⚙️' },
]

function logout() {
  document.cookie = 'admin_token=; path=/; max-age=0'
  window.location.href = '/admin/login'
}

export function AdminSidebar({ currentPath = '' }: { currentPath?: string }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'bg-ink min-h-screen flex flex-col transition-all duration-200',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className="p-4 border-b border-ink-700 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-crimson flex items-center justify-center shrink-0">
          <span className="text-cream font-bold text-sm">L</span>
        </div>
        {!collapsed && (
          <span className="text-cream font-display font-bold text-sm leading-tight">
            LDMF Admin
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto text-ink-400 hover:text-cream transition-colors text-xs"
          aria-label="Toggle sidebar"
        >
          {collapsed ? '▶' : '◀'}
        </button>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        {NAV.map((item) => {
          const active = currentPath === item.href || (item.href !== '/admin/dashboard' && currentPath.startsWith(item.href))
          return (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                active
                  ? 'bg-crimson text-cream'
                  : 'text-ink-300 hover:text-cream hover:bg-ink-700'
              )}
              title={collapsed ? item.label : undefined}
            >
              <span className="text-base shrink-0">{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </a>
          )
        })}
      </nav>

      <div className="p-4 border-t border-ink-700">
        <button
          onClick={logout}
          className="flex items-center gap-3 text-sm text-ink-400 hover:text-red-400 transition-colors w-full"
          title={collapsed ? 'Logout' : undefined}
        >
          <span className="text-base">🚪</span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}

'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const navItems = [
  { href: '/',          icon: '▦',  label: 'Dashboard' },
  { href: '/orders',    icon: '🛒', label: 'Orders' },
  { href: '/products',  icon: '📦', label: 'Products' },
  { href: '/customers', icon: '👥', label: 'Customers' },
  { href: '/analytics', icon: '📊', label: 'Analytics' },
];

const secondaryItems = [
  { href: '/settings',  icon: '⚙️', label: 'Settings' },
];

const pageTitles: Record<string, string> = {
  '/':           'Dashboard Overview',
  '/orders':     'Orders',
  '/products':   'Products',
  '/customers':  'Customers',
  '/analytics':  'Analytics',
  '/settings':   'Settings',
};

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);
  const base = '/' + pathname.split('/')[1];
  const title = pageTitles[base] ?? 'Arisch Admin';

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="layout">
      {/* Mobile overlay — tapping it closes the sidebar */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-title">ARISCH</div>
          <div className="sidebar-logo-sub">Admin Console</div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Main</div>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link ${isActive(item.href) ? 'active' : ''}`}
              onClick={closeSidebar}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}

          <div className="sidebar-section-label" style={{ marginTop: '1rem' }}>System</div>
          {secondaryItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link ${isActive(item.href) ? 'active' : ''}`}
              onClick={closeSidebar}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar">A</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">Admin User</div>
              <div className="sidebar-user-role">Super Admin</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main-content">
        {/* Topbar */}
        <header className="topbar">
          {/* Hamburger — only visible on mobile */}
          <button
            className="hamburger"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>

          <div className="topbar-title">{title}</div>

          <div className="topbar-actions">
            <div className="search-bar">
              <span style={{ color: 'var(--text-muted)' }}>🔍</span>
              <input placeholder="Search…" />
            </div>
            <div className="topbar-badge">
              🔔
              <span className="topbar-badge-count">3</span>
            </div>
            <div
              className="sidebar-avatar"
              style={{ width: 36, height: 36, fontSize: '0.8rem' }}
            >
              A
            </div>
          </div>
        </header>

        <div className="page-body fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}

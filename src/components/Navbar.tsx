'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { toggleTheme, themeLabel } = useTheme();

  const navItems = [
    { label: 'Home', href: '/' },
    { label: '3D', href: '/3d' },
    { label: 'ML', href: '/ml' },
    { label: 'AgenticAI', href: '/agenticai' },
    { label: 'Applications', href: '/applications' }
  ];

  return (
    <header className="nav" style={{ position: 'sticky', top: 0, background: 'var(--color-bg)', zIndex: 20 }}>
      <Link href="/" className="nav-brand" style={{ color: 'var(--color-text)', textDecoration: 'none' }}>
        SULTAN ABBAS
      </Link>
      {navItems.map((item) => {
        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            style={{ color: isActive ? 'var(--color-accent)' : undefined }}
          >
            {item.label}
          </Link>
        );
      })}
      <span style={{ width: '1px', height: '18px', background: 'var(--color-divider)' }}></span>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={toggleTheme}
        style={{ fontSize: '11px', letterSpacing: '.12em', padding: '5px 10px' }}
      >
        {themeLabel}
      </button>
    </header>
  );
};

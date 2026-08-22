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
    <header className="nav-wrapper">
      <div className="nav">
        <div className="nav-top-row">
          <Link href="/" className="nav-brand" style={{ color: 'var(--color-text)', textDecoration: 'none' }}>
            SULTAN ABBAS
          </Link>
          <div className="mobile-only-theme">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={toggleTheme}
              style={{ fontSize: '11px', letterSpacing: '.12em', padding: '5px 10px' }}
              aria-label="Toggle theme"
            >
              {themeLabel}
            </button>
          </div>
        </div>

        <nav className="nav-links-scroll" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                style={{
                  color: isActive ? 'var(--color-accent)' : undefined,
                  padding: '4px 2px'
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="desktop-only-theme">
          <span style={{ width: '1px', height: '18px', background: 'var(--color-divider)', marginRight: '14px', display: 'inline-block', verticalAlign: 'middle' }}></span>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={toggleTheme}
            style={{ fontSize: '11px', letterSpacing: '.12em', padding: '5px 10px' }}
            aria-label="Toggle theme"
          >
            {themeLabel}
          </button>
        </div>
      </div>
    </header>
  );
};

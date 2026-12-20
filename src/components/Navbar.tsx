'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Apps', href: '/applications' },
  { label: 'Agents', href: '/agenticai' },
  { label: 'ML', href: '/ml' },
  { label: '3D', href: '/3d' }
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { toggleTheme, themeLabel } = useTheme();

  return (
    <header className="nav wrap">
      <Link href="/" className="nav-brand">Sultan Abbas</Link>
      <nav aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
            {item.label}
          </Link>
        ))}
        <a href="#contact">Contact</a>
      </nav>
      <button type="button" className="nav-theme" onClick={toggleTheme}>
        {themeLabel}
      </button>
    </header>
  );
};

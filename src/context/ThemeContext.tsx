'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  themeLabel: string;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},
  themeLabel: 'DARK'
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let savedTheme: Theme = 'light';
    try {
      const stored = localStorage.getItem('msa-theme');
      if (stored === 'dark' || stored === 'light') {
        savedTheme = stored;
      }
    } catch {
      // ignore
    }
    setTheme(savedTheme);
    document.body.dataset.theme = savedTheme;
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.body.dataset.theme = nextTheme;
    try {
      localStorage.setItem('msa-theme', nextTheme);
    } catch {
      // ignore
    }
  };

  const themeLabel = mounted ? (theme === 'dark' ? 'LIGHT' : 'DARK') : 'DARK';

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, themeLabel }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

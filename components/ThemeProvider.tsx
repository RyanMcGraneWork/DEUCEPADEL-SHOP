'use client';

/**
 * Theme Provider - Manages dark/light mode
 * Stores preference in localStorage and applies class to <html> element
 */

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem('deuce-theme') as Theme;
    if (stored) {
      setThemeState(stored);
    } else {
      // Check system preference only after mounting
      if (typeof window !== 'undefined' && window.matchMedia) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setThemeState(prefersDark ? 'dark' : 'light');
      } else {
        setThemeState('light'); // fallback
      }
    }
  }, []);

  // Apply theme class to document
  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('deuce-theme', theme);

    // Set CSS variables for runtime theming
    if (theme === 'dark') {
      root.style.setProperty('--brand-primary', '#e8d7ff');
      root.style.setProperty('--brand-secondary', '#ff9f1c');
      root.style.setProperty('--brand-accent', '#e0607e');
    } else {
      root.style.setProperty('--brand-primary', '#435058');
      root.style.setProperty('--brand-secondary', '#ff9f1c');
      root.style.setProperty('--brand-accent', '#e0607e');
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    setThemeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  // Always provide the context, just render children conditionally
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {mounted ? children : <div style={{ visibility: 'hidden' }}>{children}</div>}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

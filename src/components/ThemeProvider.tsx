import { useEffect } from 'react';
import type { ReactNode } from 'react';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  // Always use dark mode
  useEffect(() => {
    // Apply dark theme class to document element
    document.documentElement.classList.add('dark');
  }, []);

  return <>{children}</>;
}

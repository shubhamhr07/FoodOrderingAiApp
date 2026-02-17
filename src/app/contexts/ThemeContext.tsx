import { createContext, useContext, useEffect, ReactNode } from 'react';

export interface ThemeColors {
  primary: string;      // Accent color (buttons, highlights)
  background: string;   // Main background
  dark: string;         // Dark sections and text
  surface: string;      // Cards and surfaces
}

// Locked to lime-fresh theme - no customization
const limeFreshTheme: ThemeColors = {
  primary: '#DFFF32',      // Bright lime yellow-green
  background: '#F8F5ED',   // Light warm cream (lighter background)
  dark: '#1C2120',         // Deep charcoal black
  surface: '#FFFFFF',      // White surfaces
};

interface ThemeContextType {
  theme: ThemeColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Clear any old theme from localStorage
    localStorage.removeItem('app-theme');
    
    // Apply lime-fresh theme to CSS variables
    document.documentElement.style.setProperty('--color-primary', limeFreshTheme.primary);
    document.documentElement.style.setProperty('--color-background', limeFreshTheme.background);
    document.documentElement.style.setProperty('--color-dark', limeFreshTheme.dark);
    document.documentElement.style.setProperty('--color-surface', limeFreshTheme.surface);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: limeFreshTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
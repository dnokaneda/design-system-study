export const THEMES = ['light', 'dark'] as const
export type Theme = typeof THEMES[number]

export interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

export interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: Theme
}

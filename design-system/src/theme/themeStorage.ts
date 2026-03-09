type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'theme'

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark'
}

export const themeStorage = {
  get(defaultTheme: Theme): Theme {
    if (typeof window === 'undefined') return defaultTheme
    
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(stored) ? stored : defaultTheme
  },

  set(theme: Theme) {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }
}
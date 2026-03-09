/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useLayoutEffect, useContext, useState } from 'react'
import { themeStorage } from './themeStorage'
import { themeDom } from './themeDom'
import { THEMES } from './types'
import type { Theme, ThemeContextType, ThemeProviderProps } from './types'

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

function getNextTheme(current: Theme): Theme {
    const currentIndex = THEMES.indexOf(current)
    const nextIndex = (currentIndex + 1) % THEMES.length
    return THEMES[nextIndex]
  }

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = 'light',
}) => {
  console.log('defaultTheme', defaultTheme)
  const initialTheme = themeStorage.get(defaultTheme)
  const [theme, setThemeState] = useState<Theme>(initialTheme)

  useLayoutEffect(() => {
    themeDom.apply(theme)
    themeStorage.set(theme)
  }, [theme])

  const toggleTheme = () => {
    setThemeState(prev => getNextTheme(prev))
  }

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }

  return context
}
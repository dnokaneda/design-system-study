type Theme = 'light' | 'dark'

export const themeDom = {
  apply(theme: Theme) {
    if (typeof document === 'undefined') return
    document.documentElement.setAttribute('data-theme', theme)
  }
}
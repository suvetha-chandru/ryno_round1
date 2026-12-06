export type Theme = 'light' | 'dark'

export function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('ryno-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {}
  return 'light'
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  try {
    localStorage.setItem('ryno-theme', theme)
  } catch {}
}

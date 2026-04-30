import type { Theme } from '../hooks/useTheme'
import { ThemeToggle } from './ThemeToggle'
import { profile } from '../portfolio.config'

type Props = {
  theme: Theme
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: Props) {
  const initial = profile.name.trim().charAt(0).toUpperCase()
  return (
    <header className="site-header">
      <a href="#top" className="logo" aria-label={`${profile.name} home`}>
        <span className="logo-mark">{initial}</span>
        <span className="logo-name">{profile.name}</span>
      </a>
      <nav className="site-nav" aria-label="Primary">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </header>
  )
}

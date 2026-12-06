import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Logo } from '../ui/Logo'
import { useTheme } from '../theme/ThemeContext'
import './layout.css'

const links = [
  ['Fleet', 'fleet'],
  ['How it works', 'how-it-works'],
  ['Ops Pulse', 'ops-pulse'],
  ['Business', 'business'],
  ['Drivers', 'drivers'],
  ['FAQ', 'faq'],
] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const drawerRef = useRef<HTMLDivElement>(null)
  const { theme, toggleTheme } = useTheme()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        const current = links
          .map(([, id]) => document.getElementById(id))
          .filter((section): section is HTMLElement => section !== null)
          .filter((section) => section.getBoundingClientRect().top <= 150)
          .at(-1)
        setActiveSection(current?.id ?? '')
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    drawerRef.current?.querySelector<HTMLElement>('button, a')?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key === 'Tab') {
        const nodes = drawerRef.current?.querySelectorAll<HTMLElement>('button, a')
        if (!nodes?.length) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        }
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} id="top">
      <div className="nav-inner shell">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? 'nav-active' : ''}
              aria-current={activeSection === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'light'}
          >
            <motion.span
              key={theme}
              initial={{
                opacity: 0,
                rotate: reducedMotion ? 0 : -55,
                scale: reducedMotion ? 0.9 : 0.65,
              }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: reducedMotion ? 0.14 : 0.32 }}
              className="theme-icon"
              aria-hidden="true"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.span>
          </button>
          <a className="nav-cta" href="#business">
            Book a delivery
          </a>
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-expanded={open}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
      {open && (
        <div
          className="drawer-backdrop"
          role="presentation"
          onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}
        >
          <div
            className="drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
          >
            <div className="drawer-head">
              <Logo />
              <button
                className="icon-button"
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
              >
                <X size={22} />
              </button>
            </div>
            <nav aria-label="Mobile navigation">
              {links.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={activeSection === id ? 'nav-active' : ''}
                  aria-current={activeSection === id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}

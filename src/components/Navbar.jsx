import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Forecast', href: '#forecast' },
  { label: 'Stats', href: '#stats' },
  { label: 'Search', href: '#search' },
]

export function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [theme])

  return (
    <motion.nav
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="sticky top-3 z-50 mx-auto w-full max-w-7xl px-3 sm:top-4 sm:px-5 lg:px-8"
    >
      <div className="glass-panel premium-glow relative overflow-hidden rounded-[1.8rem] transition-colors duration-300">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.05)_32%,transparent_100%)] dark:bg-[linear-gradient(135deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_32%,transparent_100%)]" />
        <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(34,211,238,0.8),rgba(168,85,247,0.75),transparent)] opacity-80" />

        <div className="relative flex items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-3.5">
          <a href="#top" className="inline-flex items-center gap-3 rounded-2xl px-1 py-1 transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-[var(--accent-soft)]">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl neon-accent text-lg font-black text-[var(--on-accent)] shadow-lg shadow-[var(--shadow)]">
              W
            </div>

            <div className="hidden md:block">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)]/90">
                WeatherWave
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">Live weather, styled for any forecast.</p>
            </div>
          </a>

          <div className="hidden items-center gap-2 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--muted-strong)] transition duration-300 hover:bg-[var(--surface-soft)] hover:text-[var(--text)] hover:shadow-[0_0_22px_var(--accent-soft)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-soft)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2 text-xs font-semibold text-[var(--text)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--surface-strong)] hover:shadow-[0_0_22px_var(--accent-soft)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-soft)] sm:text-sm"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] text-[var(--text)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--surface-strong)] hover:shadow-[0_0_22px_var(--accent-soft)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-soft)] lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-nav-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden border-t border-[var(--border)] lg:hidden"
            >
              <div className="space-y-3 px-3 py-4 sm:px-5">
                <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm font-medium text-[var(--muted-strong)] transition duration-300 hover:border-[var(--accent)] hover:bg-[var(--surface-strong)] hover:text-[var(--text)] hover:shadow-[0_0_20px_var(--accent-soft)]"
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">WeatherWave</p>
                <p className="text-sm leading-6 text-[var(--muted)]">
                  Navigate between the live overview, forecast, and conditions panel while keeping the theme one tap away.
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { SearchBar } from './components/SearchBar'
import { TailwindTest } from './components/TailwindTest'
import { WeatherBackdrop } from './components/WeatherBackdrop'
import { ForecastGrid } from './components/ForecastGrid'
import { WeatherOverview } from './components/WeatherOverview'
import { WeatherStats } from './components/WeatherStats'
import { useWeather } from './hooks/useWeather'

const DEFAULT_CITY = 'London'
const THEME_STORAGE_KEY = 'weatherwave-theme'

const pageVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
}

const sectionVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
}

export default function App() {
  const { weather, loading, error, fetchWeather } = useWeather(DEFAULT_CITY)
  const [city, setCity] = useState(DEFAULT_CITY)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') {
      return 'dark'
    }

    return window.localStorage.getItem(THEME_STORAGE_KEY) || 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  const handleSubmit = async (event) => {
    event.preventDefault()
    await fetchWeather(city)
  }

  const handleQuickCity = async (nextCity) => {
    setCity(nextCity)
    await fetchWeather(nextCity)
  }

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <motion.main
      id="top"
      variants={pageVariants}
      initial="hidden"
      animate="show"
      className="relative min-h-screen overflow-hidden bg-[var(--app-bg)] text-[var(--text)] transition-colors duration-300"
    >
      <WeatherBackdrop weatherCode={weather?.current?.weatherCode} />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-3 py-4 sm:px-5 sm:py-5 md:px-6 lg:px-8 lg:py-8">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <motion.header
          variants={sectionVariants}
          className="glass-panel mb-5 mt-5 flex flex-col gap-5 rounded-[2rem] p-4 transition-colors duration-300 sm:mb-6 sm:mt-6 sm:gap-6 sm:p-6 md:p-7"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[var(--accent)]/90">
                Premium AI Weather Dashboard
              </p>
              <h1 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-[var(--text)] transition-colors duration-300 sm:text-4xl md:text-5xl lg:text-6xl">
                A glassmorphism weather cockpit with neon energy and smooth live context.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)] transition-colors duration-300 sm:mt-4 sm:text-base md:text-lg">
                Search any city, track current conditions, and scan the next five days through a polished
                interface built for fast decision-making.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--muted)] sm:px-4 sm:text-xs sm:tracking-[0.35em]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(74,222,128,0.8)]" />
              Live weather
            </div>
          </div>

          <TailwindTest />
        </motion.header>

        <motion.section
          variants={sectionVariants}
          className="grid flex-1 gap-5 md:gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.78fr)] lg:gap-7"
        >
          <div className="space-y-5 sm:space-y-6 lg:space-y-7">
            <section id="search" className="scroll-mt-28">
              <SearchBar
                city={city}
                onCityChange={setCity}
                onSubmit={handleSubmit}
                onQuickCity={handleQuickCity}
                loading={loading}
              />
            </section>

            <section id="overview" className="scroll-mt-28">
              <WeatherOverview weather={weather} loading={loading} error={error} />
            </section>

            <section id="forecast" className="scroll-mt-28">
              <ForecastGrid weather={weather} loading={loading} />
            </section>
          </div>

          <section id="stats" className="scroll-mt-28 lg:self-start">
            <WeatherStats weather={weather} loading={loading} />
          </section>
        </motion.section>
      </div>
    </motion.main>
  )
}
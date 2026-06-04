import { AnimatePresence, motion } from 'framer-motion'
import { getWeatherBackdropTheme } from '../utils/weatherBackdrop'

const BACKDROP_CONFIG = {
  sunny: {
    base: 'from-amber-200/55 via-orange-300/20 to-sky-300/25 dark:from-amber-400/25 dark:via-orange-500/10 dark:to-sky-400/10',
    orbOne: 'bg-amber-200/60 dark:bg-amber-300/35',
    orbTwo: 'bg-orange-400/40 dark:bg-orange-500/20',
    orbThree: 'bg-yellow-100/45 dark:bg-yellow-200/20',
    accent: 'from-white/45 via-white/10 to-transparent dark:from-white/15 dark:via-white/5',
  },
  rainy: {
    base: 'from-slate-950 via-sky-950/95 to-indigo-950 dark:from-slate-950 dark:via-sky-950/95 dark:to-indigo-950',
    orbOne: 'bg-sky-400/20 dark:bg-sky-400/20',
    orbTwo: 'bg-indigo-500/20 dark:bg-indigo-500/20',
    orbThree: 'bg-cyan-300/10 dark:bg-cyan-300/10',
    accent: 'from-sky-300/30 via-sky-400/10 to-transparent dark:from-sky-300/20 dark:via-sky-400/10',
  },
  cloudy: {
    base: 'from-slate-300/70 via-slate-200/25 to-sky-200/30 dark:from-slate-900 dark:via-slate-800/90 dark:to-slate-950',
    orbOne: 'bg-slate-400/35 dark:bg-slate-200/10',
    orbTwo: 'bg-slate-500/25 dark:bg-slate-300/8',
    orbThree: 'bg-sky-300/25 dark:bg-sky-400/10',
    accent: 'from-white/35 via-white/10 to-transparent dark:from-slate-200/10 dark:via-white/5',
  },
  snow: {
    base: 'from-sky-100/75 via-cyan-100/35 to-indigo-100/30 dark:from-sky-950 dark:via-cyan-950/90 dark:to-indigo-950',
    orbOne: 'bg-white/55 dark:bg-cyan-200/15',
    orbTwo: 'bg-cyan-200/40 dark:bg-cyan-300/15',
    orbThree: 'bg-blue-200/35 dark:bg-blue-300/10',
    accent: 'from-white/45 via-cyan-100/15 to-transparent dark:from-white/10 dark:via-cyan-300/8',
  },
}

const backdropVariants = {
  hidden: { opacity: 0, scale: 1.05 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.02 },
}

function makeParticles(theme) {
  if (theme === 'rainy') {
    return Array.from({ length: 18 }, (_, index) => ({
      left: `${(index * 6.2) % 100}%`,
      delay: `${(index % 6) * 0.2}s`,
      duration: `${1.35 + (index % 4) * 0.16}s`,
    }))
  }

  if (theme === 'snow') {
    return Array.from({ length: 18 }, (_, index) => ({
      left: `${(index * 5.7) % 100}%`,
      delay: `${(index % 7) * 0.35}s`,
      duration: `${8 + (index % 5) * 1.2}s`,
      size: 6 + (index % 4) * 2,
    }))
  }

  return Array.from({ length: 8 }, (_, index) => ({
    left: `${10 + index * 11}%`,
    delay: `${(index % 4) * 0.6}s`,
  }))
}

export function WeatherBackdrop({ weatherCode }) {
  const theme = getWeatherBackdropTheme(weatherCode)
  const config = BACKDROP_CONFIG[theme]
  const particles = makeParticles(theme)

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${config.base}`} />
          <div className={`absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.32),transparent_26%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.18),transparent_24%),radial-gradient(circle_at_50%_85%,rgba(255,255,255,0.14),transparent_28%)] ${config.accent}`} />

          {theme === 'sunny' ? (
            <>
              <motion.div
                className={`absolute -left-10 top-12 h-40 w-40 rounded-full blur-3xl sm:-left-16 sm:top-10 sm:h-56 sm:w-56 lg:-left-24 lg:h-72 lg:w-72 ${config.orbOne}`}
                animate={{ x: [0, 18, 0], y: [0, -12, 0], scale: [1, 1.04, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={`absolute right-[-3rem] top-24 h-48 w-48 rounded-full blur-3xl sm:right-[-4rem] sm:h-64 sm:w-64 lg:right-[-5rem] lg:h-80 lg:w-80 ${config.orbTwo}`}
                animate={{ x: [0, -14, 0], y: [0, 10, 0], scale: [1, 1.06, 1] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={`absolute left-1/2 top-[-4rem] h-56 w-56 -translate-x-1/2 rounded-full opacity-80 blur-3xl sm:top-[-5rem] sm:h-72 sm:w-72 lg:top-[-6rem] lg:h-96 lg:w-96 ${config.orbThree}`}
                animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.08, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute left-1/2 top-16 h-36 w-36 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.95)_0%,_rgba(254,240,138,0.8)_40%,_rgba(251,191,36,0.15)_65%,_transparent_72%)] blur-2xl sm:h-44 sm:w-44 lg:h-56 lg:w-56"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              />
            </>
          ) : null}

          {theme === 'rainy' ? (
            <>
              <motion.div
                className={`absolute left-[-8%] top-12 h-36 w-36 rounded-full blur-3xl sm:h-48 sm:w-48 lg:h-60 lg:w-60 ${config.orbOne}`}
                animate={{ x: [0, 10, 0], y: [0, -6, 0], opacity: [0.45, 0.7, 0.45] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={`absolute right-[-6%] top-1/4 h-44 w-44 rounded-full blur-3xl sm:h-56 sm:w-56 lg:h-72 lg:w-72 ${config.orbTwo}`}
                animate={{ x: [0, -14, 0], y: [0, 10, 0], opacity: [0.35, 0.6, 0.35] }}
                transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-[linear-gradient(180deg,transparent_0%,rgba(15,23,42,0.08)_35%,rgba(2,6,23,0.35)_100%)] dark:bg-[linear-gradient(180deg,transparent_0%,rgba(15,23,42,0.08)_35%,rgba(2,6,23,0.35)_100%)]" />
              <div className="absolute inset-0">
                {particles.map((particle, index) => (
                  <motion.span
                    key={`rain-${index}`}
                    className="weather-rain-line absolute top-[-10%] h-20 w-px rounded-full bg-[linear-gradient(180deg,transparent_0%,rgba(255,255,255,0.72)_35%,rgba(255,255,255,0.95)_100%)] opacity-70"
                    style={{ left: particle.left, animationDelay: particle.delay, animationDuration: particle.duration }}
                  />
                ))}
              </div>
            </>
          ) : null}

          {theme === 'cloudy' ? (
            <>
              <motion.div
                className={`absolute left-[-10%] top-16 h-36 w-36 rounded-full blur-3xl sm:h-56 sm:w-56 lg:h-72 lg:w-72 ${config.orbOne}`}
                animate={{ x: [0, 18, 0], y: [0, -8, 0], scale: [1, 1.03, 1] }}
                transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={`absolute right-[-8%] top-28 h-48 w-48 rounded-full blur-3xl sm:h-60 sm:w-60 lg:h-80 lg:w-80 ${config.orbTwo}`}
                animate={{ x: [0, -16, 0], y: [0, 12, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={`absolute left-1/2 top-1/3 h-56 w-56 -translate-x-1/2 rounded-full blur-3xl sm:h-72 sm:w-72 lg:h-96 lg:w-96 ${config.orbThree}`}
                animate={{ x: [0, 10, 0], y: [0, -10, 0], opacity: [0.45, 0.75, 0.45] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.03)_45%,transparent_100%)] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_45%,transparent_100%)]" />
            </>
          ) : null}

          {theme === 'snow' ? (
            <>
              <motion.div
                className={`absolute left-[-10%] top-16 h-36 w-36 rounded-full blur-3xl sm:h-56 sm:w-56 lg:h-72 lg:w-72 ${config.orbOne}`}
                animate={{ x: [0, 14, 0], y: [0, -10, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={`absolute right-[-6%] top-24 h-48 w-48 rounded-full blur-3xl sm:h-60 sm:w-60 lg:h-80 lg:w-80 ${config.orbTwo}`}
                animate={{ x: [0, -10, 0], y: [0, 10, 0], scale: [1, 1.04, 1] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="absolute inset-0">
                {particles.map((particle, index) => (
                  <motion.span
                    key={`snow-${index}`}
                    className="weather-snowflake absolute top-[-8%] rounded-full bg-white/80 shadow-[0_0_20px_rgba(255,255,255,0.38)]"
                    style={{
                      left: particle.left,
                      width: `${particle.size}px`,
                      height: `${particle.size}px`,
                      animationDelay: particle.delay,
                      animationDuration: particle.duration,
                    }}
                  />
                ))}
              </div>
            </>
          ) : null}

          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,transparent_0%,rgba(2,6,23,0.06)_100%)] dark:bg-[linear-gradient(180deg,transparent_0%,rgba(2,6,23,0.18)_100%)]" />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

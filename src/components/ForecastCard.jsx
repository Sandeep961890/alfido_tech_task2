import { motion } from 'framer-motion'
import { weatherIconByCode, weatherLabelByCode } from '../utils/weatherCodes'
import { getOpenWeatherIconAlt, getOpenWeatherIconUrl } from '../utils/openWeatherIcons'

export function ForecastCard({ day, className = '' }) {
  if (!day) {
    return null
  }

  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`group relative overflow-hidden rounded-[1.6rem] border border-[var(--border)] bg-[linear-gradient(180deg,var(--surface-soft),color-mix(in_srgb,var(--surface-soft)_72%,var(--accent-soft)_28%))] p-4 text-center shadow-lg shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/35 hover:shadow-[0_0_30px_var(--accent-soft)] sm:p-5 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.16),_transparent_40%),radial-gradient(circle_at_bottom,_rgba(168,85,247,0.1),_transparent_36%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[var(--text)] sm:text-base">{day.dayLabel}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[var(--muted)] sm:text-xs sm:tracking-[0.3em]">{day.date}</p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <img
            src={getOpenWeatherIconUrl(day.weatherIcon, '2x')}
            alt={getOpenWeatherIconAlt(weatherLabelByCode(day.weatherCode), day.dayLabel)}
            className="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
            loading="lazy"
          />
          <p className="text-sm font-semibold text-[var(--text)] sm:text-base">{weatherLabelByCode(day.weatherCode)}</p>
        </div>

        <div className="space-y-1">
          <p className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">{Math.round(day.max)}°</p>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted)] sm:text-xs sm:tracking-[0.3em]">
            Low {Math.round(day.min)}°
          </p>
        </div>
      </div>
    </motion.article>
  )
}
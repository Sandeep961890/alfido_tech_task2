import { motion } from 'framer-motion'
import { FiDroplets, FiThermometer, FiWind } from 'react-icons/fi'
import { weatherIconByCode, weatherLabelByCode } from '../utils/weatherCodes'
import { getOpenWeatherIconAlt, getOpenWeatherIconUrl } from '../utils/openWeatherIcons'

export function WeatherCard({ weather, className = '' }) {
  if (!weather) {
    return (
      <div
        className={`theme-surface rounded-3xl border p-5 sm:p-6 md:p-8 ${className}`}
      >
        <p className="text-xs uppercase tracking-[0.32em] text-[var(--accent)]/90 sm:text-sm sm:tracking-[0.35em]">Weather card</p>
        <p className="mt-3 text-base font-medium text-[var(--text)] sm:text-lg">No weather data available</p>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)] sm:text-base">
          Pass a weather object with location and current conditions to render this card.
        </p>
      </div>
    )
  }

  const cityName = [weather.location?.name, weather.location?.country].filter(Boolean).join(', ')
  const conditionLabel = weatherLabelByCode(weather.current?.weatherCode)
  const conditionIcon = weatherIconByCode(weather.current?.weatherCode)
  const conditionImage = getOpenWeatherIconUrl(weather.current?.weatherIcon, '4x')
  const temperature = Math.round(weather.current?.temperature ?? 0)
  const feelsLike = Math.round(weather.current?.feelsLike ?? 0)
  const humidity = Math.round(weather.current?.humidity ?? 0)
  const windSpeed = Math.round(weather.current?.windSpeed ?? 0)

  return (
    <motion.article
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`group relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_24px_80px_var(--shadow)] backdrop-blur-2xl transition-colors duration-300 sm:p-6 md:p-8 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.18),_transparent_32%)] opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute -right-16 top-6 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/80 sm:tracking-[0.4em]">
              Live weather
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)] transition-colors duration-300 sm:text-3xl lg:text-4xl">
              {cityName || 'Unknown city'}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)] transition-colors duration-300 sm:text-base">
              {weather.location?.admin1 ? `${weather.location.admin1} • ` : ''}
              Updated just now
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-2 text-sm text-[var(--text)] shadow-lg shadow-[var(--shadow)]">
            <img src={conditionImage} alt={getOpenWeatherIconAlt(conditionLabel, cityName)} className="h-8 w-8 sm:h-10 sm:w-10" loading="lazy" />
            <span>{conditionLabel}</span>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(240px,0.85fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] lg:items-end">
          <div className="space-y-5">
            <div className="flex flex-wrap items-end gap-3 sm:gap-4">
              <span className="text-5xl font-semibold tracking-tight text-[var(--text)] transition-colors duration-300 sm:text-6xl lg:text-7xl">
                {temperature}°
              </span>
              <span className="pb-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--muted)] transition-colors duration-300 sm:pb-3 sm:text-sm sm:tracking-[0.35em]">
                feels {feelsLike}°
              </span>
            </div>

            <p className="max-w-xl text-sm leading-7 text-[var(--muted)] transition-colors duration-300 sm:text-base">
              {weather.daily?.[0]
                ? `Today ranges from ${Math.round(weather.daily[0].min)}° to ${Math.round(
                    weather.daily[0].max,
                  )}° with ${humidity}% humidity and wind near ${windSpeed} km/h.`
                : `Humidity is ${humidity}% and wind is around ${windSpeed} km/h.`}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-2">
            <MetricCard icon={<FiDroplets />} label="Humidity" value={`${humidity}%`} />
            <MetricCard icon={<FiWind />} label="Wind" value={`${windSpeed} km/h`} />
            <MetricCard icon={<FiThermometer />} label="Feels like" value={`${feelsLike}°`} />
            <MetricCard
              icon={
                <img
                  src={conditionImage}
                  alt={getOpenWeatherIconAlt(conditionLabel, cityName)}
                  className="h-5 w-5 shrink-0"
                  loading="lazy"
                />
              }
              label="Condition"
              value={conditionLabel}
            />
          </div>
        </div>

        {weather.timezone ? (
          <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-slate-400 sm:text-xs sm:tracking-[0.3em]">
            <span className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-2">
              Timezone
            </span>
            <span className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-2 tracking-[0.2em] text-slate-200">
              {weather.timezone}
            </span>
          </div>
        ) : null}
      </div>
    </motion.article>
  )
}

function MetricCard({ icon, label, value }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 shadow-lg shadow-[var(--shadow)] transition duration-300 hover:border-[var(--accent)]/30 hover:bg-[var(--surface)]">
      <div className="flex items-center gap-2 text-[var(--muted)]">
        <span className="text-lg text-[var(--accent)]" aria-hidden="true">
          {icon}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.24em] sm:text-xs sm:tracking-[0.28em]">{label}</span>
      </div>
      <div className="mt-3 text-sm font-semibold tracking-tight text-[var(--text)] sm:text-base">{value}</div>
    </div>
  )
}
import { weatherIconByCode, weatherLabelByCode } from '../utils/weatherCodes'
import { getOpenWeatherIconAlt, getOpenWeatherIconUrl } from '../utils/openWeatherIcons'

function LoadingCard() {
  return (
    <div className="glass-panel rounded-[2rem] p-5 transition-colors duration-300 sm:p-6 md:p-8">
      <div className="animate-pulse space-y-4">
        <div className="h-4 w-24 rounded-full bg-[var(--surface-soft)] sm:w-28" />
        <div className="h-8 w-44 rounded-full bg-[var(--surface-soft)] sm:h-10 sm:w-60" />
        <div className="h-24 rounded-2xl bg-[var(--surface-soft)] sm:h-28" />
      </div>
    </div>
  )
}

export function WeatherOverview({ weather, loading, error }) {
  if (loading && !weather) {
    return <LoadingCard />
  }

  if (error) {
    return (
      <div className="glass-panel rounded-[2rem] border border-rose-400/20 bg-gradient-to-br from-rose-500/14 via-rose-500/8 to-transparent p-5 text-rose-950 shadow-2xl shadow-[var(--shadow)] transition-colors duration-300 dark:text-rose-100 sm:p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-700/80 dark:text-rose-200/80 sm:text-sm">Search failed</p>
        <p className="mt-3 text-base font-medium leading-7 sm:text-lg">{error}</p>
      </div>
    )
  }

  if (!weather) {
    return null
  }

  return (
    <article className="glass-panel rounded-[2rem] p-5 transition-colors duration-300 sm:p-6 md:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]/90 sm:text-sm">Current weather</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)] transition-colors duration-300 sm:text-3xl lg:text-4xl">
            {weather.location.name}
            {weather.location.country ? `, ${weather.location.country}` : ''}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)] transition-colors duration-300 sm:text-base">
            {weather.location.admin1 ? `${weather.location.admin1} • ` : ''}
            Updated just now
          </p>
        </div>

        <div className="rounded-[1.5rem] border border-[var(--border)] bg-[linear-gradient(135deg,var(--surface-soft),color-mix(in_srgb,var(--surface-soft)_70%,var(--accent-soft)_30%))] px-4 py-3 text-left shadow-[0_0_30px_var(--accent-soft)] sm:text-right">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">Condition</p>
          <div className="mt-2 flex items-center gap-3 text-base font-medium text-[var(--text)] sm:justify-end sm:text-lg">
            <img
              src={getOpenWeatherIconUrl(weather.current.weatherIcon, '2x')}
              alt={getOpenWeatherIconAlt(
                weatherLabelByCode(weather.current.weatherCode),
                weather.location.name,
              )}
              className="h-10 w-10 shrink-0"
              loading="lazy"
            />
            <span className="text-[var(--text)]">{weatherLabelByCode(weather.current.weatherCode)}</span>
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-5 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-6">
        <div>
          <div className="flex flex-wrap items-end gap-3 sm:gap-4">
            <span className="text-5xl font-semibold tracking-tight text-[var(--text)] transition-all duration-300 sm:text-6xl lg:text-7xl">
              {Math.round(weather.current.temperature)}°
            </span>
            <span className="pb-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--muted)] transition-colors duration-300 sm:pb-3 sm:text-sm sm:tracking-[0.35em]">
              feels {Math.round(weather.current.feelsLike)}°
            </span>
          </div>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)] transition-colors duration-300 sm:mt-4 sm:text-base md:text-lg">
            Today stays around {Math.round(weather.daily[0].min)}° to {Math.round(weather.daily[0].max)}° with{' '}
            {weather.current.humidity}% humidity and wind near {Math.round(weather.current.windSpeed)} km/h.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-[1.5rem] border border-[var(--border)] bg-[linear-gradient(180deg,var(--surface-soft),color-mix(in_srgb,var(--surface-soft)_78%,var(--accent-soft)_22%))] p-4 text-sm shadow-[0_0_30px_var(--accent-soft)] sm:grid-cols-4 lg:max-w-xl">
          <Stat value={`${weather.current.humidity}%`} label="Humidity" />
          <Stat value={`${Math.round(weather.current.windSpeed)} km/h`} label="Wind" />
          <Stat value={`${Math.round(weather.daily[0].max)}°`} label="High" />
          <Stat value={`${Math.round(weather.daily[0].min)}°`} label="Low" />
        </div>
      </div>
    </article>
  )
}

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 py-4 text-center transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_22px_var(--accent-soft)]">
      <div className="text-sm font-semibold text-[var(--text)] sm:text-base">{value}</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[var(--muted)] sm:text-[11px] sm:tracking-[0.25em]">{label}</div>
    </div>
  )
}
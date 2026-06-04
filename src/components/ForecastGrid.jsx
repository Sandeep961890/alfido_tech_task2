import { Loader } from './Loader'
import { ForecastCard } from './ForecastCard'

function LoadingForecast() {
  return (
    <Loader label="Loading 5-day forecast..." />
  )
}

export function ForecastGrid({ weather, loading }) {
  if (loading && !weather) {
    return <LoadingForecast />
  }

  if (!weather) {
    return null
  }

  return (
    <section className="glass-panel rounded-[2rem] p-5 transition-colors duration-300 sm:p-6 md:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]/90 sm:text-sm">Forecast</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--text)] transition-colors duration-300 sm:text-2xl">
            Next five days
          </h3>
        </div>
        <p className="text-sm text-[var(--muted)] sm:max-w-xs sm:text-right">Daily temperatures and conditions</p>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {weather.daily.map((day) => (
          <ForecastCard key={day.date} day={day} />
        ))}
      </div>
    </section>
  )
}
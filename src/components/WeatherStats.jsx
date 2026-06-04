function LoadingStats() {
  return (
    <div className="glass-panel rounded-[2rem] p-5 transition-colors duration-300 sm:p-6 md:p-8 lg:sticky lg:top-8">
      <div className="animate-pulse space-y-4">
        <div className="h-5 w-32 rounded-full bg-[var(--surface-soft)]" />
        <div className="h-28 rounded-2xl bg-[var(--surface-soft)]" />
        <div className="h-28 rounded-2xl bg-[var(--surface-soft)]" />
      </div>
    </div>
  )
}

export function WeatherStats({ weather, loading }) {
  if (loading && !weather) {
    return <LoadingStats />
  }

  if (!weather) {
    return null
  }

  return (
    <aside className="glass-panel rounded-[2rem] p-5 transition-colors duration-300 sm:p-6 md:p-8 lg:sticky lg:top-8">
      <p className="text-sm uppercase tracking-[0.35em] text-[var(--accent)]/90">Details</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--text)] transition-colors duration-300 sm:text-2xl">Conditions at a glance</h3>

      <div className="mt-5 space-y-4 sm:mt-6">
        <InfoRow label="Latitude" value={weather.location.latitude.toFixed(2)} />
        <InfoRow label="Longitude" value={weather.location.longitude.toFixed(2)} />
        <InfoRow label="Timezone" value={weather.timezone} />
        <InfoRow label="Feels like" value={`${Math.round(weather.current.feelsLike)}°`} />
        <InfoRow label="Wind speed" value={`${Math.round(weather.current.windSpeed)} km/h`} />
        <InfoRow label="Humidity" value={`${weather.current.humidity}%`} />
      </div>

      <div className="mt-5 rounded-[1.4rem] border border-[var(--accent)]/20 bg-[linear-gradient(135deg,var(--accent-soft),color-mix(in_srgb,var(--surface-soft)_75%,var(--accent-soft)_25%))] p-4 text-sm text-[var(--text)] shadow-[0_0_30px_var(--accent-soft)] transition-colors duration-300 sm:mt-6">
        Powered by Axios + OpenWeather, designed for quick mobile searches.
      </div>
    </aside>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_var(--accent-soft)]">
      <span className="text-xs text-[var(--muted)] sm:text-sm">{label}</span>
      <span className="text-sm font-semibold text-[var(--text)] sm:text-base">{value}</span>
    </div>
  )
}
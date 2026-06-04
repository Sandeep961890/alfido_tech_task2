export function Loader({ label = 'Loading weather data...' }) {
  return (
    <div className="theme-surface flex min-h-[220px] w-full items-center justify-center rounded-3xl border px-5 py-8 text-center backdrop-blur-xl sm:min-h-[240px] sm:px-6 sm:py-10">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-14 w-14 sm:h-16 sm:w-16">
          <div className="absolute inset-0 rounded-full border-4 border-[var(--accent)]/20" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[var(--accent)] border-r-[var(--accent)] animate-spin motion-reduce:animate-none" />
          <div className="absolute inset-3 rounded-full bg-[var(--accent-soft)] blur-sm" />
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)]/90 sm:text-sm">
            Please wait
          </p>
          <p className="text-sm text-[var(--muted)] sm:text-base">{label}</p>
        </div>
      </div>
    </div>
  )
}
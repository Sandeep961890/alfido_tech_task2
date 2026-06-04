export function TailwindTest() {
  return (
    <section className="rounded-3xl border border-[var(--border)] bg-gradient-to-r from-[var(--accent-soft)] to-sky-500/10 p-4 shadow-lg shadow-[var(--shadow)] transition-colors duration-300 sm:p-5 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Tailwind test</p>
          <h2 className="mt-2 text-base font-semibold leading-snug text-[var(--text)] sm:text-lg lg:text-xl">
            Utility classes are working
          </h2>
          <p className="mt-1 text-sm leading-6 text-[var(--muted)] sm:text-base">
            This card confirms the Tailwind pipeline is compiling on Vite.
          </p>
        </div>
        <button className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] transition hover:bg-[var(--accent-strong)] sm:px-5 sm:py-2.5">
          Ready
        </button>
      </div>
    </section>
  )
}
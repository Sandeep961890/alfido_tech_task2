import { motion } from 'framer-motion'
import { FiSearch } from 'react-icons/fi'

const quickCities = ['London', 'Tokyo', 'Nairobi', 'New York']
const containerVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
}

export function SearchBar({ city, onCityChange, onSubmit, onQuickCity, loading }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-4"
    >
      <motion.form
        variants={itemVariants}
        onSubmit={onSubmit}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="glass-panel group relative flex flex-col gap-3 rounded-[2rem] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/35 hover:shadow-[0_0_0_1px_var(--accent-soft),0_24px_50px_var(--shadow),0_0_28px_var(--accent-soft)] sm:flex-row sm:items-center sm:p-5"
      >
        <label className="sr-only" htmlFor="city-search">
          Search city
        </label>

        <motion.div className="relative min-w-0 flex-1" transition={{ duration: 0.2, ease: 'easeOut' }}>
          <FiSearch
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[var(--muted)] transition-colors duration-300 group-focus-within:text-[var(--accent)]"
            aria-hidden="true"
          />
          <input
            id="city-search"
            type="text"
            value={city}
            onChange={(event) => onCityChange(event.target.value)}
            placeholder="Search a city or region"
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-3.5 pl-11 pr-4 text-sm text-[var(--text)] outline-none transition duration-300 placeholder:text-[var(--muted)] focus:border-[var(--accent)]/70 focus:bg-[var(--surface-strong)] focus:ring-4 focus:ring-[var(--accent-soft)] sm:text-base"
          />
        </motion.div>

        <motion.button
          variants={itemVariants}
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="premium-button inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-[var(--on-accent)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_var(--accent-soft),0_0_26px_var(--accent-neon)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-6 sm:py-4 sm:text-base"
        >
          <FiSearch aria-hidden="true" />
          {loading ? 'Searching...' : 'Search'}
        </motion.button>
      </motion.form>

      <motion.div variants={itemVariants} className="flex flex-wrap gap-2 sm:gap-3">
        {quickCities.map((preset) => (
          <motion.button
            key={preset}
            type="button"
            onClick={() => onQuickCity?.(preset)}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--muted-strong)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/50 hover:bg-[var(--accent-soft)] hover:text-[var(--text)] hover:shadow-[0_0_20px_var(--accent-soft)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-soft)] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            {preset}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  )
}
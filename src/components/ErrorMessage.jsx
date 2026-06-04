import { motion } from 'framer-motion'
import { FiAlertTriangle, FiCloudOff, FiSearch, FiWifiOff } from 'react-icons/fi'

function getErrorDetails(message = '') {
  const normalizedMessage = message.toLowerCase()

  if (normalizedMessage.includes('network') || normalizedMessage.includes('fetch')) {
    return {
      title: 'Network error',
      description: 'Check your connection and try again.',
      icon: FiWifiOff,
      accent: 'from-sky-500/15 to-cyan-400/10',
      border: 'border-sky-400/20',
      iconBg: 'bg-sky-400/15 text-sky-200',
    }
  }

  if (
    normalizedMessage.includes('invalid') ||
    normalizedMessage.includes('city') ||
    normalizedMessage.includes('not found') ||
    normalizedMessage.includes('no city')
  ) {
    return {
      title: 'Invalid city',
      description: 'Please enter a valid city name and try again.',
      icon: FiSearch,
      accent: 'from-amber-500/15 to-orange-400/10',
      border: 'border-amber-400/20',
      iconBg: 'bg-amber-400/15 text-amber-200',
    }
  }

  return {
    title: 'Weather request failed',
    description: message || 'Something went wrong while loading weather data.',
    icon: FiAlertTriangle,
    accent: 'from-rose-500/15 to-pink-400/10',
    border: 'border-rose-400/20',
    iconBg: 'bg-rose-400/15 text-rose-200',
  }
}

export function ErrorMessage({ message, onRetry, className = '' }) {
  if (!message) {
    return null
  }

  const details = getErrorDetails(message)
  const Icon = details.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className={`relative overflow-hidden rounded-3xl border ${details.border} bg-[var(--surface-strong)] p-4 shadow-2xl shadow-[var(--shadow)] backdrop-blur-xl transition-colors duration-300 sm:p-6 md:p-8 ${className}`}
      role="alert"
      aria-live="polite"
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${details.accent} opacity-90`} />
      <div className="absolute -right-10 top-0 h-24 w-24 rounded-full bg-white/5 blur-2xl" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="flex items-start gap-4">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${details.iconBg}`}>
            <Icon className="text-xl" aria-hidden="true" />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">
              Error
            </p>
            <h2 className="text-lg font-semibold tracking-tight text-[var(--text)] transition-colors duration-300 sm:text-xl md:text-2xl">
              {details.title}
            </h2>
            <p className="max-w-2xl text-sm leading-6 text-[var(--muted-strong)] transition-colors duration-300 sm:text-base">
              {details.description}
            </p>
          </div>
        </div>

        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] hover:shadow-lg hover:shadow-[var(--shadow)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-soft)] sm:px-5 sm:py-2.5"
          >
            Retry
          </button>
        ) : null}
      </div>

      <div className="relative mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
        <FiCloudOff className="text-base text-[var(--accent)]" aria-hidden="true" />
        <span>{message}</span>
      </div>
    </motion.div>
  )
}
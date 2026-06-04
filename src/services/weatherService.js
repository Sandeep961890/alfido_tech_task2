import { assertOpenWeatherConfigured, openWeatherClient, openWeatherEndpoints } from './apiClient'

function formatTimezone(offsetSeconds) {
  const totalMinutes = Math.round(offsetSeconds / 60)
  const sign = totalMinutes >= 0 ? '+' : '-'
  const absoluteMinutes = Math.abs(totalMinutes)
  const hours = String(Math.trunc(absoluteMinutes / 60)).padStart(2, '0')
  const minutes = String(absoluteMinutes % 60).padStart(2, '0')

  return `UTC${sign}${hours}:${minutes}`
}

function toDailyForecast(list) {
  const groupedDays = new Map()

  for (const item of list) {
    const dateKey = item.dt_txt.slice(0, 10)
    const currentHour = new Date(item.dt_txt).getHours()
    const weatherCode = item.weather?.[0]?.id ?? 800
    const temperature = item.main?.temp ?? 0
    const weatherIcon = item.weather?.[0]?.icon ?? '01d'

    if (!groupedDays.has(dateKey)) {
      groupedDays.set(dateKey, {
        date: dateKey,
        dayLabel: new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(
          new Date(`${dateKey}T12:00:00Z`),
        ),
        max: temperature,
        min: temperature,
        weatherCode,
        weatherIcon,
        score: Math.abs(currentHour - 12),
      })
      continue
    }

    const day = groupedDays.get(dateKey)
    day.max = Math.max(day.max, temperature)
    day.min = Math.min(day.min, temperature)

    const nextScore = Math.abs(currentHour - 12)
    if (nextScore < day.score) {
      day.weatherCode = weatherCode
      day.weatherIcon = weatherIcon
      day.score = nextScore
    }
  }

  return Array.from(groupedDays.values()).slice(0, 5).map(({ score, ...day }) => day)
}

export async function getFiveDayForecast(city) {
  assertOpenWeatherConfigured()

  const response = await openWeatherClient.get(openWeatherEndpoints.forecast, {
    params: { q: city },
  })

  return {
    city: response.data?.city ?? null,
    days: toDailyForecast(response.data?.list ?? []),
  }
}

export async function getWeatherData(city) {
  assertOpenWeatherConfigured()

  const [currentResponse, forecastResponse] = await Promise.all([
    openWeatherClient.get(openWeatherEndpoints.currentWeather, {
      params: { q: city },
    }),
    openWeatherClient.get(openWeatherEndpoints.forecast, {
      params: { q: city },
    }),
  ])

  const current = currentResponse.data
  const forecast = forecastResponse.data
  const daily = toDailyForecast(forecast.list ?? [])

  return {
    location: {
      name: current.name,
      country: current.sys?.country,
      admin1: '',
      latitude: current.coord?.lat,
      longitude: current.coord?.lon,
    },
    timezone: formatTimezone(current.timezone ?? forecast.city?.timezone ?? 0),
    current: {
      temperature: current.main?.temp,
      feelsLike: current.main?.feels_like,
      humidity: current.main?.humidity,
      windSpeed: current.wind?.speed,
      weatherCode: current.weather?.[0]?.id ?? 800,
      weatherIcon: current.weather?.[0]?.icon ?? '01d',
    },
    daily,
  }
}
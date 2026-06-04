import { useEffect, useState } from 'react'
import { getWeatherData } from '../services/weatherService'

export function useWeather(initialCity) {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchWeather = async (city) => {
    const nextCity = city.trim()

    if (!nextCity) {
      setWeatherData(null)
      setError('Enter a city to search.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const data = await getWeatherData(nextCity)
      setWeatherData(data)
    } catch (requestError) {
      setWeatherData(null)
      setError(
        requestError instanceof Error ? requestError.message : 'Unable to load weather right now.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void fetchWeather(initialCity)
  }, [initialCity])

  return {
    weather: weatherData,
    loading,
    error,
    fetchWeather,
  }
}
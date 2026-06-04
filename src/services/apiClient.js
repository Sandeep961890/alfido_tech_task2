import axios from 'axios'

const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

export const openWeatherClient = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  params: {
    appid: apiKey,
    units: 'metric',
    lang: 'en',
  },
})

export const openWeatherEndpoints = {
  currentWeather: '/weather',
  forecast: '/forecast',
}

export function assertOpenWeatherConfigured() {
  if (!apiKey) {
    throw new Error('Missing VITE_OPENWEATHER_API_KEY in .env.')
  }
}
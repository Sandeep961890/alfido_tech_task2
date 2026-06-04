export function getOpenWeatherIconUrl(iconCode, size = '2x') {
  if (!iconCode) {
    return ''
  }

  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`
}

export function getOpenWeatherIconAlt(condition, location) {
  const locationSuffix = location ? ` for ${location}` : ''
  return `OpenWeather icon for ${condition}${locationSuffix}`
}
const WEATHER_BACKDROP_THEMES = {
  sunny: 'sunny',
  rainy: 'rainy',
  cloudy: 'cloudy',
  snow: 'snow',
}

export function getWeatherBackdropTheme(weatherCode) {
  if (weatherCode === 800 || weatherCode === 0) {
    return WEATHER_BACKDROP_THEMES.sunny
  }

  if (
    (weatherCode >= 200 && weatherCode <= 531) ||
    (weatherCode >= 61 && weatherCode <= 82) ||
    weatherCode === 95 ||
    weatherCode === 96 ||
    weatherCode === 99
  ) {
    return WEATHER_BACKDROP_THEMES.rainy
  }

  if (weatherCode >= 600 && weatherCode <= 622) {
    return WEATHER_BACKDROP_THEMES.snow
  }

  if (weatherCode === 801 || weatherCode === 802 || weatherCode === 803 || weatherCode === 804 || weatherCode === 1 || weatherCode === 2 || weatherCode === 3 || weatherCode === 45 || weatherCode === 48 || weatherCode === 701 || weatherCode === 711 || weatherCode === 721 || weatherCode === 731 || weatherCode === 741 || weatherCode === 751 || weatherCode === 761 || weatherCode === 762 || weatherCode === 771 || weatherCode === 781) {
    return WEATHER_BACKDROP_THEMES.cloudy
  }

  return WEATHER_BACKDROP_THEMES.cloudy
}

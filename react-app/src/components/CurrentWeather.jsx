import { getWeatherDescription } from '../services/weatherService'
import './CurrentWeather.css'

export default function CurrentWeather({ location, currentWeather, timezone }) {
  const weatherInfo = getWeatherDescription(currentWeather.weather_code)
  const date = new Date(currentWeather.time).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="current-weather-card">
      <div className="weather-header-section">
        <div className="location-info">
          <h2 className="location-name">{location.name}</h2>
          {location.admin1 && <p className="location-region">{location.admin1}</p>}
          {location.country && <p className="location-country">{location.country}</p>}
          <p className="weather-date">{date}</p>
          <p className="timezone">Timezone: {timezone}</p>
        </div>
        <div className="weather-icon-large">
          <span className="icon">{weatherInfo.icon}</span>
        </div>
      </div>

      <div className="weather-main-info">
        <div className="temperature-section">
          <div className="temperature-value">{Math.round(currentWeather.temperature_2m)}°C</div>
          <div className="weather-description">{weatherInfo.description}</div>
        </div>

        <div className="feels-like">
          <p>Feels like <span>{Math.round(currentWeather.apparent_temperature)}°C</span></p>
        </div>
      </div>

      <div className="weather-details-grid">
        <div className="detail-item">
          <div className="detail-icon">💧</div>
          <div className="detail-content">
            <div className="detail-label">Humidity</div>
            <div className="detail-value">{currentWeather.relative_humidity_2m}%</div>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">💨</div>
          <div className="detail-content">
            <div className="detail-label">Wind Speed</div>
            <div className="detail-value">{Math.round(currentWeather.wind_speed_10m)} km/h</div>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">🧭</div>
          <div className="detail-content">
            <div className="detail-label">Wind Direction</div>
            <div className="detail-value">{Math.round(currentWeather.wind_direction_10m)}°</div>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">🌧️</div>
          <div className="detail-content">
            <div className="detail-label">Precipitation</div>
            <div className="detail-value">{currentWeather.precipitation.toFixed(1)} mm</div>
          </div>
        </div>
      </div>
    </div>
  )
}

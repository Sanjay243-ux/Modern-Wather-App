import { getWeatherDescription } from '../services/weatherService'
import './ForecastCard.css'

export default function ForecastCard({ date, maxTemp, minTemp, weatherCode, precipitation }) {
  const weatherInfo = getWeatherDescription(weatherCode)
  const dateObj = new Date(date)
  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' })
  const monthDay = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  return (
    <div className="forecast-card">
      <div className="forecast-date">
        <div className="day-name">{dayName}</div>
        <div className="month-day">{monthDay}</div>
      </div>

      <div className="forecast-weather-icon">
        {weatherInfo.icon}
      </div>

      <div className="forecast-description">
        {weatherInfo.description}
      </div>

      <div className="forecast-temps">
        <div className="temp-max">
          <span className="temp-label">Max</span>
          <span className="temp-value">{Math.round(maxTemp)}°</span>
        </div>
        <div className="temp-divider"></div>
        <div className="temp-min">
          <span className="temp-label">Min</span>
          <span className="temp-value">{Math.round(minTemp)}°</span>
        </div>
      </div>

      {precipitation > 0 && (
        <div className="forecast-precipitation">
          🌧️ {precipitation.toFixed(1)} mm
        </div>
      )}
    </div>
  )
}

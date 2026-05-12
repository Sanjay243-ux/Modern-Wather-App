import { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import WeatherSearch from './components/WeatherSearch'
import CurrentWeather from './components/CurrentWeather'
import ForecastCard from './components/ForecastCard'
import { getWeather } from './services/weatherService'

export default function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedLocation, setSelectedLocation] = useState(null)

  const handleLocationSelect = async (location) => {
    setSelectedLocation(location)
    setLoading(true)
    setError(null)
    try {
      const data = await getWeather(location.latitude, location.longitude)
      setWeatherData(data)
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <header className="weather-header">
        <div className="header-content">
          <h1 className="header-title">🌍 Weather App</h1>
          <p className="header-subtitle">Get Real-time Weather Anywhere</p>
        </div>
      </header>

      <main className="container-lg py-5">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <WeatherSearch onLocationSelect={handleLocationSelect} />
          </div>

          <div className="col-lg-8">
            {loading && (
              <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Fetching weather data...</p>
              </div>
            )}

            {error && (
              <div className="alert alert-danger alert-dismissible fade show" role="alert">
                {error}
                <button type="button" className="btn-close" onClick={() => setError(null)}></button>
              </div>
            )}

            {weatherData && selectedLocation && !loading && (
              <>
                <CurrentWeather 
                  location={selectedLocation}
                  currentWeather={weatherData.current}
                  timezone={weatherData.timezone}
                />
                
                <div className="mt-5">
                  <h3 className="mb-4">📅 7-Day Forecast</h3>
                  <div className="row">
                    {weatherData.daily.time.map((date, index) => (
                      <div key={index} className="col-md-6 col-lg-4 mb-3">
                        <ForecastCard
                          date={date}
                          maxTemp={weatherData.daily.temperature_2m_max[index]}
                          minTemp={weatherData.daily.temperature_2m_min[index]}
                          weatherCode={weatherData.daily.weather_code[index]}
                          precipitation={weatherData.daily.precipitation_sum[index]}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {!weatherData && !loading && !error && (
              <div className="text-center text-muted py-5">
                <h4>🔍 Search for a city to view weather</h4>
                <p>Enter a city name in the search box to get started</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="weather-footer mt-5">
        <p>Powered by Open-Meteo API | Real-time Weather Data</p>
      </footer>
    </div>
  )
}
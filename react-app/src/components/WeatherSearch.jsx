import { useState } from 'react'
import { searchCities } from '../services/weatherService'
import './WeatherSearch.css'

export default function WeatherSearch({ onLocationSelect }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleSearch = async (e) => {
    const value = e.target.value
    setSearchQuery(value)

    if (value.length > 2) {
      setIsSearching(true)
      try {
        const results = await searchCities(value)
        setSuggestions(results)
        setShowSuggestions(true)
      } catch (error) {
        console.error('Search error:', error)
        setSuggestions([])
      } finally {
        setIsSearching(false)
      }
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleSelectLocation = (location) => {
    const fullName = location.admin1 
      ? `${location.name}, ${location.admin1}${location.country ? ', ' + location.country : ''}`
      : `${location.name}${location.country ? ', ' + location.country : ''}`
    
    setSearchQuery(fullName)
    setShowSuggestions(false)
    setSuggestions([])
    
    onLocationSelect({
      name: location.name,
      admin1: location.admin1,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude
    })
  }

  return (
    <div className="search-container">
      <div className="search-box">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search for a city..."
            value={searchQuery}
            onChange={handleSearch}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          />
          {isSearching && (
            <span className="search-spinner">
              <div className="spinner-border spinner-border-sm" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </span>
          )}
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <div className="suggestions-dropdown">
            {suggestions.map((location, index) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => handleSelectLocation(location)}
              >
                <div className="suggestion-name">{location.name}</div>
                <div className="suggestion-details">
                  {location.admin1 && <span>{location.admin1}, </span>}
                  {location.country && <span>{location.country}</span>}
                </div>
              </div>
            ))}
          </div>
        )}

        {showSuggestions && suggestions.length === 0 && !isSearching && searchQuery.length > 2 && (
          <div className="suggestions-dropdown">
            <div className="suggestion-item text-muted">No cities found</div>
          </div>
        )}
      </div>

      <div className="recent-searches mt-4">
        <h6>Quick Links</h6>
        <button 
          className="btn btn-outline-primary btn-sm me-2 mb-2"
          onClick={() => handleSelectLocation({ name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.0060 })}
        >
          New York
        </button>
        <button 
          className="btn btn-outline-primary btn-sm me-2 mb-2"
          onClick={() => handleSelectLocation({ name: 'London', country: 'United Kingdom', latitude: 51.5074, longitude: -0.1278 })}
        >
          London
        </button>
        <button 
          className="btn btn-outline-primary btn-sm me-2 mb-2"
          onClick={() => handleSelectLocation({ name: 'Tokyo', country: 'Japan', latitude: 35.6762, longitude: 139.6503 })}
        >
          Tokyo
        </button>
        <button 
          className="btn btn-outline-primary btn-sm mb-2"
          onClick={() => handleSelectLocation({ name: 'Sydney', country: 'Australia', latitude: -33.8688, longitude: 151.2093 })}
        >
          Sydney
        </button>
      </div>
    </div>
  )
}

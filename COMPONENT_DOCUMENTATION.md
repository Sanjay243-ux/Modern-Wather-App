# 🏗️ Modern Weather App - Component Documentation

## Architecture Overview

```
App.jsx (Main Component)
├── WeatherSearch.jsx (Sidebar)
├── CurrentWeather.jsx (Main Display)
└── ForecastCard.jsx × 7 (Forecast Grid)

weatherService.js (Utility)
├── searchCities()
├── getWeather()
└── getWeatherDescription()
```

## 📦 Components Breakdown

### 1. **App.jsx** - Main Application Container
**Purpose**: Root component managing app state and weather data

**Props**: None (root component)

**State**:
- `weatherData` - Current and forecast weather data
- `loading` - Loading state indicator
- `error` - Error messages
- `selectedLocation` - Currently selected location

**Features**:
- Manages main layout with header and footer
- Handles location selection from search
- Fetches weather data via API
- Displays loading spinner during data fetch
- Shows error alerts if API calls fail
- Conditionally renders components based on state

**Key Functions**:
- `handleLocationSelect()` - Processes selected location and fetches weather

---

### 2. **WeatherSearch.jsx** - City Search Component
**Location**: `src/components/WeatherSearch.jsx`

**Purpose**: Allows users to search and select cities

**Props**:
- `onLocationSelect` - Callback function when location is selected

**State**:
- `searchQuery` - Current search input value
- `suggestions` - Array of city suggestions
- `isSearching` - API call in progress state
- `showSuggestions` - Dropdown visibility

**Features**:
- Real-time search with debouncing via 200+ character minimum
- Live suggestions dropdown
- Quick link buttons for popular cities
- Loading indicator during search
- Spinner shows when fetching suggestions

**API Integration**:
- Calls `searchCities()` from weatherService
- Geocoding API provides city suggestions

**Styling**: `WeatherSearch.css`
- Gradient purple background
- Smooth animations and transitions
- Responsive dropdown

---

### 3. **CurrentWeather.jsx** - Current Conditions Display
**Location**: `src/components/CurrentWeather.jsx`

**Purpose**: Shows current weather information for selected location

**Props**:
- `location` - Location object with name, region, country
- `currentWeather` - Current weather data from API
- `timezone` - Timezone of the location

**Displays**:
- Location name, region, country
- Current date and timezone
- Large temperature display (72°C)
- Weather condition with emoji
- "Feels like" temperature
- Weather details grid:
  - Humidity (💧)
  - Wind speed (💨)
  - Wind direction (🧭)
  - Precipitation (🌧️)

**Styling**: `CurrentWeather.css`
- Gradient card background
- Responsive grid layout
- Hover effects on detail cards
- Animation on component load

**Accessibility**:
- Clear visual hierarchy
- Large readable text
- Color contrast compliance

---

### 4. **ForecastCard.jsx** - Individual Forecast Card
**Location**: `src/components/ForecastCard.jsx`

**Purpose**: Displays single day forecast

**Props**:
- `date` - Date string (ISO format)
- `maxTemp` - Maximum temperature for day
- `minTemp` - Minimum temperature for day
- `weatherCode` - WMO weather code
- `precipitation` - Amount of precipitation

**Displays**:
- Day of week (shortened, e.g., "Mon")
- Date (e.g., "May 11")
- Weather emoji (based on WMO code)
- Weather description (e.g., "Partly Cloudy")
- Max/min temperature with visual separator
- Precipitation amount (if > 0)

**Styling**: `ForecastCard.css`
- Gradient card with purple theme
- Floating animation on weather icon
- Hover lift effect
- Responsive text sizing

**Features**:
- Compact design for grid layout
- Shows only precipitation if > 0mm
- Readable temperature display

---

### 5. **weatherService.js** - API Integration Layer
**Location**: `src/services/weatherService.js`

**Functions**:

#### `searchCities(query)`
- **Input**: City name string
- **Output**: Array of city objects
- **Uses**: Open-Meteo Geocoding API
- **Parameters Sent**:
  - `name`: Search query
  - `count`: 10 results max
  - `language`: English
  - `format`: JSON

**Example Response**:
```javascript
{
  results: [
    {
      name: "New York",
      latitude: 40.7128,
      longitude: -74.0060,
      country: "United States",
      admin1: "New York"
    },
    // ... more results
  ]
}
```

#### `getWeather(latitude, longitude)`
- **Input**: Coordinates
- **Output**: Complete weather data object
- **Uses**: Open-Meteo Weather API
- **Includes**:
  - Current weather (temperature, humidity, etc.)
  - Hourly forecast
  - Daily forecast (7 days)
  - Timezone information

**Example Response Structure**:
```javascript
{
  current: {
    temperature_2m: 25,
    humidity_2m: 65,
    wind_speed_10m: 12,
    // ... more fields
  },
  daily: {
    time: ["2024-05-11", "2024-05-12", ...],
    temperature_2m_max: [28, 26, ...],
    temperature_2m_min: [18, 16, ...],
    weather_code: [1, 3, ...],
    // ... more fields
  },
  timezone: "America/New_York"
}
```

#### `getWeatherDescription(code)`
- **Input**: WMO weather code (0-99)
- **Output**: Object with icon emoji and description
- **Examples**:
  - 0 → {icon: "☀️", description: "Clear Sky"}
  - 1 → {icon: "🌤️", description: "Mainly Clear"}
  - 61 → {icon: "🌧️", description: "Slight Rain"}
  - 95 → {icon: "⛈️", description: "Thunderstorm"}

---

## 🎨 Styling Files

### `App.css` - Global App Styles
- `.app-container` - Main flex container
- `.weather-header` - Header with gradient
- `.weather-footer` - Footer section
- Animations: `fadeInDown`, `fadeInUp`
- Responsive media queries

### `index.css` - Global Styles
- Body and root element styles
- Bootstrap overrides
- Component-wide transitions
- Custom scrollbar styling

### Component-Specific CSS
Each component has dedicated CSS for:
- Layout and positioning
- Colors and gradients
- Animations and transitions
- Hover effects
- Responsive breakpoints

---

## 📊 Data Flow Diagram

```
User Input (Search)
        ↓
WeatherSearch.jsx
        ↓
searchCities() → Open-Meteo API
        ↓
handleLocationSelect()
        ↓
getWeather() → Open-Meteo API
        ↓
App.jsx (Updates State)
        ↓
Render Components:
├── CurrentWeather.jsx
└── ForecastCard.jsx × 7
```

---

## 🔄 State Management

**App.jsx manages**:
- `weatherData` - Complete API response
- `loading` - Boolean during API calls
- `error` - Error message string
- `selectedLocation` - Current location object

**Component State**:
- WeatherSearch: Search input, suggestions, loading
- CurrentWeather: (receives all data as props)
- ForecastCard: (receives all data as props)

---

## 🌐 API Integration Details

### Open-Meteo API
- **Free tier**: Unlimited requests
- **No authentication**: No API key required
- **Rate limiting**: Reasonable free tier limits
- **Base URLs**:
  - Geocoding: `https://geocoding-api.open-meteo.com`
  - Weather: `https://api.open-meteo.com`

### Weather Parameters Requested
- `temperature_2m` - Temperature at 2 meters
- `relative_humidity_2m` - Humidity at 2 meters
- `apparent_temperature` - "Feels like" temperature
- `precipitation` - Current precipitation
- `weather_code` - WMO weather classification
- `wind_speed_10m` - Wind speed at 10 meters
- `wind_direction_10m` - Wind direction at 10 meters

---

## 📱 Responsive Design

### Breakpoints
- **Desktop** (>768px): Full layout with sidebar + main content
- **Tablet** (768px-576px): Stacked layout
- **Mobile** (<576px): Single column, optimized spacing

### Responsive Components
- Search box adapts width
- Weather cards stack vertically on small screens
- Font sizes scale down on mobile
- Touch-friendly button sizes

---

## ✨ Key Features Implementation

### Autocomplete Search
- Debounces API calls (min 2 characters)
- Shows suggestions in dropdown
- Click to select and auto-close
- Display format: "City, Region, Country"

### Current Weather Display
- Large temperature display
- Location details with timezone
- 4-column detail grid
- "Feels like" comparison

### 7-Day Forecast
- Responsive grid (auto-fit columns)
- Individual cards with hover effects
- Weather emoji based on WMO codes
- Optional precipitation display

### Error Handling
- Try-catch in API calls
- User-friendly error messages
- Dismissible alert component

### Loading States
- Spinner during API fetch
- "Loading..." message
- Visual feedback to user

---

## 🚀 Performance Optimizations

1. **Component Splitting**: Separate components for reusability
2. **Service Layer**: Centralized API calls
3. **Conditional Rendering**: Only renders when needed
4. **CSS Animations**: Hardware-accelerated transforms
5. **Lazy Loading**: Vite handles code splitting

---

## 🔧 Common Customizations

### Add New Weather Parameter
1. Add to `getWeather()` params in weatherService.js
2. Add to `current` object in API response
3. Display in CurrentWeather.jsx detail grid

### Change Color Scheme
1. Update gradient colors in CSS files
2. Look for `#667eea` and `#764ba2`
3. Replace with new color hex values

### Add More Quick Links
1. Add button in WeatherSearch.jsx
2. Include location name, country, coordinates

---

This documentation should help understand the complete architecture and how all components work together!

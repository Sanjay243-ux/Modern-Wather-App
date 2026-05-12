# 🌍 Modern Weather App

A beautiful, responsive weather application built with **React**, **Bootstrap**, and the **Open-Meteo API**. Get real-time weather data for any location in the world without needing an API key!

## ✨ Features

- 🔍 **City Search**: Search for any city worldwide with autocomplete suggestions
- 📍 **Quick Links**: Pre-configured buttons for popular cities (New York, London, Tokyo, Sydney)
- 🌤️ **Current Weather**: Display temperature, humidity, wind speed, and weather conditions
- 📅 **7-Day Forecast**: See the upcoming week's weather at a glance
- 🎨 **Modern UI**: Beautiful gradient designs and smooth animations
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🚀 **Free API**: Uses Open-Meteo, a completely free weather API (no API key required)
- ⚡ **Real-time Data**: Updates instantly when you search for a new location

## 🛠️ Tech Stack

- **React 19.2.5** - UI library
- **Vite** - Fast build tool
- **Bootstrap 5.3.8** - CSS framework
- **Axios** - HTTP client
- **Open-Meteo API** - Weather data provider

## 📋 Project Structure

```
react-app/
├── src/
│   ├── components/
│   │   ├── WeatherSearch.jsx      # Search component with autocomplete
│   │   ├── WeatherSearch.css      # Search styling
│   │   ├── CurrentWeather.jsx     # Current weather display
│   │   ├── CurrentWeather.css     # Current weather styling
│   │   ├── ForecastCard.jsx       # Individual forecast card
│   │   └── ForecastCard.css       # Forecast card styling
│   ├── services/
│   │   └── weatherService.js      # API integration
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # App-level styling
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── package.json
├── vite.config.js
└── index.html
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd react-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Go to `http://localhost:5173` (or the URL shown in your terminal)

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## 🌐 How It Works

### Weather Search
- Type a city name in the search box
- Get autocomplete suggestions from the Open-Meteo Geocoding API
- Select a city to load its weather data

### Weather Display
The app shows:
- **Current Weather**: Temperature, "feels like" temperature, weather condition
- **Weather Details**: Humidity, wind speed, wind direction, precipitation
- **7-Day Forecast**: Daily max/min temperatures, weather conditions, and precipitation

### API Integration
The app uses two main endpoints from Open-Meteo:

1. **Geocoding API** (`https://geocoding-api.open-meteo.com/v1/search`)
   - Converts city names to coordinates
   - Provides city suggestions

2. **Weather API** (`https://api.open-meteo.com/v1/forecast`)
   - Fetches current and forecasted weather
   - Provides hourly and daily data

## 🎨 Customization

### Change Theme Colors
Edit the gradient colors in CSS files:
- `src/components/WeatherSearch.css`
- `src/components/CurrentWeather.css`
- `src/components/ForecastCard.css`
- `src/App.css`

Replace `#667eea` and `#764ba2` with your preferred colors.

### Add More Quick Links
In `src/components/WeatherSearch.jsx`, add more buttons to the "Quick Links" section:
```jsx
<button 
  className="btn btn-outline-primary btn-sm me-2 mb-2"
  onClick={() => handleSelectLocation({ 
    name: 'Paris', 
    country: 'France', 
    latitude: 48.8566, 
    longitude: 2.3522 
  })}
>
  Paris
</button>
```

## 📊 Weather Codes
The app uses WMO (World Meteorological Organization) weather codes to determine weather conditions. These are automatically converted to emoji and descriptions in `weatherService.js`.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🐛 Troubleshooting

### Weather data not loading?
- Check your internet connection
- Ensure the API endpoints are accessible
- Open browser console (F12) to see any errors

### Styling looks off?
- Clear your browser cache
- Make sure Bootstrap CSS is imported in `main.jsx`
- Check browser compatibility (use modern browser like Chrome, Firefox, Safari, or Edge)

## 📱 Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔗 Resources

- [Open-Meteo API Documentation](https://open-meteo.com/en/docs)
- [React Documentation](https://react.dev)
- [Bootstrap Documentation](https://getbootstrap.com/docs)
- [Vite Documentation](https://vitejs.dev)

## 📄 License
This project is open source and available under the MIT License.

## 🤝 Contributing
Feel free to fork, modify, and use this project for your own purposes!

---

**Made with ❤️ using React, Bootstrap, and Open-Meteo API**

Enjoy exploring the weather! 🌤️⛅🌧️

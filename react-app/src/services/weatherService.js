import axios from 'axios';

const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export const searchCities = async (query) => {
  try {
    const response = await axios.get(GEO_API_URL, {
      params: {
        name: query,
        count: 10,
        language: 'en',
        format: 'json'
      }
    });
    return response.data.results || [];
  } catch (error) {
    console.error('Error searching cities:', error);
    throw error;
  }
};

export const getWeather = async (latitude, longitude) => {
  try {
    const response = await axios.get(WEATHER_API_URL, {
      params: {
        latitude,
        longitude,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m',
        hourly: 'temperature_2m,precipitation_probability,weather_code',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',
        timezone: 'auto',
        forecast_days: 7
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

// WMO Weather codes interpretation
export const getWeatherDescription = (code) => {
  const weatherCodes = {
    0: { icon: '☀️', description: 'Clear Sky' },
    1: { icon: '🌤️', description: 'Mainly Clear' },
    2: { icon: '⛅', description: 'Partly Cloudy' },
    3: { icon: '☁️', description: 'Overcast' },
    45: { icon: '🌫️', description: 'Foggy' },
    48: { icon: '🌫️', description: 'Foggy' },
    51: { icon: '🌧️', description: 'Light Drizzle' },
    53: { icon: '🌧️', description: 'Moderate Drizzle' },
    55: { icon: '🌧️', description: 'Dense Drizzle' },
    61: { icon: '🌧️', description: 'Slight Rain' },
    63: { icon: '🌧️', description: 'Moderate Rain' },
    65: { icon: '⛈️', description: 'Heavy Rain' },
    71: { icon: '❄️', description: 'Slight Snow' },
    73: { icon: '❄️', description: 'Moderate Snow' },
    75: { icon: '❄️', description: 'Heavy Snow' },
    77: { icon: '❄️', description: 'Snow Grains' },
    80: { icon: '🌧️', description: 'Slight Rain Showers' },
    81: { icon: '🌧️', description: 'Moderate Rain Showers' },
    82: { icon: '⛈️', description: 'Violent Rain Showers' },
    85: { icon: '❄️', description: 'Slight Snow Showers' },
    86: { icon: '❄️', description: 'Heavy Snow Showers' },
    95: { icon: '⛈️', description: 'Thunderstorm' },
    96: { icon: '⛈️', description: 'Thunderstorm with Hail' },
    99: { icon: '⛈️', description: 'Thunderstorm with Hail' }
  };
  return weatherCodes[code] || { icon: '🌡️', description: 'Unknown' };
};

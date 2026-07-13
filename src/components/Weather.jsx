import React, { useState, useEffect, useCallback } from 'react'
import { MapPin, Droplets, Wind, RefreshCw, CloudOff } from 'lucide-react'

// WMO weather code -> readable label + icon (challenge 3)
const WEATHER_CODES = {
  0: { label: 'Clear sky', icon: '☀️' },
  1: { label: 'Mostly clear', icon: '🌤️' },
  2: { label: 'Partly cloudy', icon: '⛅' },
  3: { label: 'Overcast', icon: '☁️' },
  45: { label: 'Fog', icon: '🌫️' },
  48: { label: 'Fog', icon: '🌫️' },
  51: { label: 'Light drizzle', icon: '🌦️' },
  53: { label: 'Drizzle', icon: '🌦️' },
  55: { label: 'Heavy drizzle', icon: '🌧️' },
  61: { label: 'Light rain', icon: '🌦️' },
  63: { label: 'Rain', icon: '🌧️' },
  65: { label: 'Heavy rain', icon: '🌧️' },
  71: { label: 'Light snow', icon: '🌨️' },
  73: { label: 'Snow', icon: '❄️' },
  75: { label: 'Heavy snow', icon: '❄️' },
  80: { label: 'Rain showers', icon: '🌦️' },
  95: { label: 'Thunderstorm', icon: '⛈️' },
}

const getCondition = (code) => WEATHER_CODES[code] || { label: 'Unknown', icon: '🌡️' }

const DEFAULT_LOCATION = { lat: 23.0225, lon: 72.5714, name: 'Ahmedabad' } // fallback if geolocation is denied

const Weather = () => {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [locationName, setLocationName] = useState(DEFAULT_LOCATION.name)

  const fetchWeather = useCallback(async (lat, lon) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`
      )
      if (!res.ok) throw new Error('Weather service unavailable')
      const data = await res.json()
      setWeather(data.current)
    } catch (err) {
      console.error('Weather fetch failed:', err)
      setError('Could not load weather right now')
    } finally {
      setLoading(false)
    }
  }, [])

  // step 48: try geolocation, fall back to a default city on denial/failure (challenge 2)
  useEffect(() => {
    if (!navigator.geolocation) {
      fetchWeather(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocationName('Your location')
        fetchWeather(pos.coords.latitude, pos.coords.longitude)
      },
      (geoErr) => {
        console.warn('Geolocation denied or failed, using default city:', geoErr.message)
        setLocationName(DEFAULT_LOCATION.name)
        fetchWeather(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon)
      },
      { timeout: 8000 }
    )
  }, [fetchWeather])

  const condition = weather ? getCondition(weather.weather_code) : null

  return (
    <div className="p-6 max-w-sm">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Weather</h1>
        <p className="text-sm text-gray-500 mt-0.5">What to dress for</p>
      </div>

      <div className="bg-white border border-sky-100 rounded-2xl p-6 min-h-[200px]">
        {loading ? (
          // step 53 / challenge 1 — skeleton instead of a blank card
          <div className="animate-pulse space-y-4">
            <div className="h-3 bg-gray-100 rounded-full w-1/2" />
            <div className="h-10 bg-gray-100 rounded-full w-2/3" />
            <div className="flex gap-4">
              <div className="h-3 bg-gray-100 rounded-full w-16" />
              <div className="h-3 bg-gray-100 rounded-full w-16" />
            </div>
          </div>
        ) : error ? (
          // step 54 — graceful fallback message, not a broken UI
          <div className="flex flex-col items-center justify-center h-full text-center py-6">
            <CloudOff className="w-8 h-8 text-gray-300 mb-2" />
            <p className="text-[13px] text-gray-500">{error}</p>
            <button
              onClick={() => fetchWeather(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon)}
              className="mt-3 inline-flex items-center gap-1.5 text-sky-600 text-[12.5px] font-medium hover:underline"
            >
              <RefreshCw className="w-3 h-3" />
              Try again
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-1 text-[12.5px] text-gray-400 mb-3">
              <MapPin className="w-3.5 h-3.5" />
              {locationName}
            </div>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{condition.icon}</span>
              <div>
                <div className="text-3xl font-semibold text-gray-900">
                  {Math.round(weather.temperature_2m)}°C
                </div>
                <div className="text-[13px] text-gray-500">{condition.label}</div>
              </div>
            </div>

            <div className="flex gap-5 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1.5 text-[12.5px] text-gray-500">
                <Droplets className="w-3.5 h-3.5 text-sky-400" />
                {weather.relative_humidity_2m}% humidity
              </div>
              <div className="flex items-center gap-1.5 text-[12.5px] text-gray-500">
                <Wind className="w-3.5 h-3.5 text-sky-400" />
                {Math.round(weather.wind_speed_10m)} km/h
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Weather
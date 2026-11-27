import { useState } from 'react'
import axios from 'axios'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import ForecastRow from './components/ForecastRow'
import StatGrid from './components/StatGrid'
import ApiKeySetup from './components/ApiKeySetup'
import Loader from './components/Loader'
import ErrorMessage from './components/ErrorMessage'
import './App.css'

const API_BASE = 'https://api.openweathermap.org/data/2.5'

function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('owm_api_key') || '')
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [unit, setUnit] = useState('C')

  const saveKey = (key) => {
    localStorage.setItem('owm_api_key', key)
    setApiKey(key)
  }

  const fetchWeather = async (searchCity) => {
    const target = searchCity || city
    if (!target.trim()) return
    if (!apiKey) { setError('Please enter your API key first.'); return }

    setLoading(true)
    setError('')
    setWeather(null)
    setForecast([])

    try {
      const [weatherRes, forecastRes] = await Promise.all([
        axios.get(`${API_BASE}/weather`, {
          params: { q: target, appid: apiKey, units: 'metric' }
        }),
        axios.get(`${API_BASE}/forecast`, {
          params: { q: target, appid: apiKey, units: 'metric' }
        })
      ])

      setWeather(weatherRes.data)

      // Get one entry per day (noon time preferred)
      const daily = {}
      forecastRes.data.list.forEach(item => {
        const date = item.dt_txt.split(' ')[0]
        if (!daily[date]) daily[date] = item
        else if (item.dt_txt.includes('12:00')) daily[date] = item
      })
      setForecast(Object.values(daily).slice(0, 5))
    } catch (err) {
      if (err.response?.status === 404) setError('City not found. Please check the spelling.')
      else if (err.response?.status === 401) setError('Invalid API key. Please check and try again.')
      else setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const toF = (c) => ((c * 9) / 5 + 32).toFixed(1)
  const displayTemp = (c) => unit === 'C' ? `${c.toFixed(1)}°C` : `${toF(c)}°F`

  return (
    <div className="app-wrapper">
      <div className="bg-blob blob1" />
      <div className="bg-blob blob2" />
      <div className="bg-blob blob3" />

      <div className="card">
        <div className="card-header">
          <h1 className="app-title">
            <i className="fa-solid fa-cloud-sun" /> WeatherNow
          </h1>
          <p className="subtitle">Real-time weather, anywhere on Earth</p>
        </div>

        {!apiKey ? (
          <ApiKeySetup onSave={saveKey} />
        ) : (
          <>
            <SearchBar
              city={city}
              setCity={setCity}
              onSearch={fetchWeather}
            />

            {error && <ErrorMessage message={error} />}
            {loading && <Loader />}

            {weather && !loading && (
              <>
                <WeatherCard
                  weather={weather}
                  unit={unit}
                  setUnit={setUnit}
                  displayTemp={displayTemp}
                />
                <StatGrid weather={weather} />
                {forecast.length > 0 && (
                  <ForecastRow forecast={forecast} displayTemp={displayTemp} />
                )}
              </>
            )}

            {!weather && !loading && !error && (
              <div className="empty-state">
                <i className="fa-solid fa-cloud-sun-rain fa-3x" />
                <p>Search for a city to see the weather</p>
              </div>
            )}

            <button className="change-key-btn" onClick={() => setApiKey('')}>
              <i className="fa-solid fa-key" /> Change API Key
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default App

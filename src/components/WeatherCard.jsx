import './WeatherCard.css'

function getDate() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })
}

export default function WeatherCard({ weather, unit, setUnit, displayTemp }) {
  const { name, sys, main, weather: wArr, wind } = weather
  const w = wArr[0]
  const iconUrl = `https://openweathermap.org/img/wn/${w.icon}@2x.png`

  return (
    <div className="weather-card">
      <div className="location-row">
        <div>
          <h2 className="city-name">{name}</h2>
          <p className="country-label">
            <i className="fa-solid fa-location-dot" /> {sys.country}
          </p>
        </div>
        <div className="date-block">
          <p className="date-text">{getDate()}</p>
        </div>
      </div>

      <div className="main-weather">
        <div className="icon-temp">
          <img src={iconUrl} alt={w.description} className="weather-icon" />
          <div className="temp-block">
            <span className="temp-value">{displayTemp(main.temp)}</span>
            <div className="unit-toggle">
              <button
                className={unit === 'C' ? 'active' : ''}
                onClick={() => setUnit('C')}
              >°C</button>
              <span>|</span>
              <button
                className={unit === 'F' ? 'active' : ''}
                onClick={() => setUnit('F')}
              >°F</button>
            </div>
          </div>
        </div>

        <div className="desc-block">
          <p className="desc-text">{w.description}</p>
          <p className="feels-like">Feels like {displayTemp(main.feels_like)}</p>
          <p className="high-low">
            H: {displayTemp(main.temp_max)} &nbsp;/&nbsp; L: {displayTemp(main.temp_min)}
          </p>
        </div>
      </div>
    </div>
  )
}

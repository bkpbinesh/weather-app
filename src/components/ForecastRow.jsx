import './ForecastRow.css'

function getDayName(dtTxt) {
  const date = new Date(dtTxt)
  return date.toLocaleDateString('en-IN', { weekday: 'short' })
}

export default function ForecastRow({ forecast, displayTemp }) {
  return (
    <div className="forecast-section">
      <h3 className="section-title">
        <i className="fa-solid fa-calendar-days" /> 5-Day Forecast
      </h3>
      <div className="forecast-row">
        {forecast.map((item) => (
          <div className="forecast-card" key={item.dt}>
            <p className="day-name">{getDayName(item.dt_txt)}</p>
            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt={item.weather[0].description}
              className="forecast-icon"
            />
            <p className="forecast-temp">{displayTemp(item.main.temp)}</p>
            <p className="forecast-desc">{item.weather[0].main}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

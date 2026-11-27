import './StatGrid.css'

function formatTime(unix, offset) {
  const d = new Date((unix + offset) * 1000)
  return d.toISOString().slice(11, 16)
}

export default function StatGrid({ weather }) {
  const { main, wind, visibility, sys } = weather
  const offset = weather.timezone

  const stats = [
    { icon: 'fa-droplet',    label: 'Humidity',    value: `${main.humidity}%` },
    { icon: 'fa-wind',       label: 'Wind Speed',  value: `${(wind.speed * 3.6).toFixed(1)} km/h` },
    { icon: 'fa-gauge-high', label: 'Pressure',    value: `${main.pressure} hPa` },
    { icon: 'fa-eye',        label: 'Visibility',  value: `${(visibility / 1000).toFixed(1)} km` },
    { icon: 'fa-sun',        label: 'Sunrise',     value: formatTime(sys.sunrise, offset) + ' UTC' },
    { icon: 'fa-moon',       label: 'Sunset',      value: formatTime(sys.sunset, offset) + ' UTC' },
  ]

  return (
    <div className="stats-grid">
      {stats.map((s) => (
        <div className="stat-card" key={s.label}>
          <i className={`fa-solid ${s.icon}`} />
          <div>
            <p className="stat-label">{s.label}</p>
            <p className="stat-value">{s.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

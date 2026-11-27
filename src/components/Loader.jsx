import './Loader.css'

export default function Loader() {
  return (
    <div className="loader-wrap">
      <div className="spinner" />
      <p>Fetching weather data...</p>
    </div>
  )
}

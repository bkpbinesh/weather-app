import { useRef } from 'react'
import './SearchBar.css'

export default function SearchBar({ city, setCity, onSearch }) {
  const inputRef = useRef()

  const handleKey = (e) => {
    if (e.key === 'Enter') onSearch()
  }

  return (
    <div className="search-box">
      <i className="fa-solid fa-magnifying-glass search-icon" />
      <input
        ref={inputRef}
        type="text"
        value={city}
        onChange={e => setCity(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Search city (e.g. Kochi, Delhi, New York)..."
      />
      <button onClick={() => onSearch()}>Search</button>
    </div>
  )
}

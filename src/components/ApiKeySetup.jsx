import { useState } from 'react'
import './ApiKeySetup.css'

export default function ApiKeySetup({ onSave }) {
  const [key, setKey] = useState('')

  return (
    <div className="api-setup">
      <div className="api-icon">
        <i className="fa-solid fa-key" />
      </div>
      <h3>Setup Required</h3>
      <p>
        This app uses <strong>OpenWeatherMap API</strong>.<br />
        Get a <strong>free API key</strong> at{' '}
        <a href="https://openweathermap.org/api" target="_blank" rel="noreferrer">
          openweathermap.org
        </a>
      </p>
      <div className="api-input-row">
        <input
          type="text"
          value={key}
          onChange={e => setKey(e.target.value)}
          placeholder="Paste your API key here..."
          onKeyDown={e => e.key === 'Enter' && key.trim() && onSave(key.trim())}
        />
        <button
          onClick={() => key.trim() && onSave(key.trim())}
          disabled={!key.trim()}
        >
          Save
        </button>
      </div>
      <p className="api-hint">Your key is stored locally in your browser only.</p>
    </div>
  )
}

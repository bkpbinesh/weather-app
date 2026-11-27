import './ErrorMessage.css'

export default function ErrorMessage({ message }) {
  return (
    <div className="error-msg">
      <i className="fa-solid fa-triangle-exclamation" />
      <span>{message}</span>
    </div>
  )
}

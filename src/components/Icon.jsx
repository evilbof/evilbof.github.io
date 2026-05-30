export default function Icon({ name, className = '', filled = false, size = 24 }) {
  return (
    <span
      className={`material-icon ${className}`}
      style={{
        fontSize: size,
        fontVariationSettings: filled ? "'FILL' 1" : "'FILL' 0",
      }}
    >
      {name}
    </span>
  )
}

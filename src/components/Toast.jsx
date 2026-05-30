import Icon from './Icon'

export default function Toast({ message, visible }) {
  if (!visible) return null

  return (
    <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[100] glass-panel px-6 py-4 rounded-lg flex items-center gap-3 animate-[fadeIn_0.3s_ease]">
      <Icon name="check_circle" className="text-primary-container" size={20} />
      <span className="font-mono text-label-mono text-text-primary">{message}</span>
    </div>
  )
}

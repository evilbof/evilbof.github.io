import { useRef } from 'react'

export function useMagneticRef(strength = 10) {
  const ref = useRef(null)

  const onMouseMove = (event) => {
    const element = ref.current
    if (!element) return

    const rect = element.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    const xMove = (x / (rect.width / 2)) * strength
    const yMove = (y / (rect.height / 2)) * strength

    element.style.transform = `translate(${xMove}px, ${yMove}px)`
  }

  const onMouseLeave = () => {
    const element = ref.current
    if (!element) return
    element.style.transform = 'translate(0px, 0px)'
  }

  return { ref, onMouseMove, onMouseLeave }
}

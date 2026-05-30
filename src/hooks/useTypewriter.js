import { useEffect, useState } from 'react'

export function useTypewriter(phrases, typingSpeed = 100, deletingSpeed = 50) {
  const [text, setText] = useState('')

  useEffect(() => {
    let cancelled = false
    let phraseIndex = 0
    let charIndex = 0
    let isDeleting = false
    let timeoutId

    const tick = () => {
      if (cancelled) return

      const current = phrases[phraseIndex]

      if (!isDeleting) {
        charIndex += 1
        setText(current.slice(0, charIndex))

        if (charIndex === current.length) {
          isDeleting = true
          timeoutId = setTimeout(tick, 2000)
          return
        }

        timeoutId = setTimeout(tick, typingSpeed)
        return
      }

      charIndex -= 1
      setText(current.slice(0, charIndex))

      if (charIndex === 0) {
        isDeleting = false
        phraseIndex = (phraseIndex + 1) % phrases.length
        timeoutId = setTimeout(tick, 500)
        return
      }

      timeoutId = setTimeout(tick, deletingSpeed)
    }

    timeoutId = setTimeout(tick, typingSpeed)

    return () => {
      cancelled = true
      clearTimeout(timeoutId)
    }
  }, [phrases, typingSpeed, deletingSpeed])

  return text
}

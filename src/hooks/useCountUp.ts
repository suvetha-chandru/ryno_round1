import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

export function useCountUp(value: number, active: boolean, duration = 650) {
  const [count, setCount] = useState(0)
  const current = useRef(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!active) return
    if (reducedMotion) return

    const from = current.current
    const started = performance.now()
    let frame = 0
    const animate = (now: number) => {
      const progress = Math.min((now - started) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      const next = from + (value - from) * eased
      current.current = next
      setCount(next)
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [active, duration, reducedMotion, value])

  return reducedMotion ? value : count
}

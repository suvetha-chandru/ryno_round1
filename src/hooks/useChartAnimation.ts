import { useEffect, useRef, useState } from 'react'
import { useInView } from './useInView'
import { useReducedMotion } from './useReducedMotion'

export function useChartAnimation() {
  const { ref, inView } = useInView<HTMLDivElement>('80px')
  const reducedMotion = useReducedMotion()
  const hasAnimated = useRef(false)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (!inView || reducedMotion || hasAnimated.current) return
    hasAnimated.current = true
    setAnimate(true)
    const timer = window.setTimeout(() => setAnimate(false), 900)
    return () => window.clearTimeout(timer)
  }, [inView, reducedMotion])

  return { ref, animate }
}

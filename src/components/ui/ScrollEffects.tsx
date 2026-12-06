import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function ScrollProgress() {
  const barRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const range = document.documentElement.scrollHeight - window.innerHeight
        const progress = range > 0 ? window.scrollY / range : 0
        if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return <span className="scroll-progress" ref={barRef} aria-hidden="true" />
}

export function CursorGlow() {
  const reducedMotion = useReducedMotion()
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return
    const move = (event: PointerEvent) => {
      glowRef.current?.style.setProperty('--pointer-x', `${event.clientX}px`)
      glowRef.current?.style.setProperty('--pointer-y', `${event.clientY}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reducedMotion])

  if (reducedMotion) return null
  return <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
}

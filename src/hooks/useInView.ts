import { useEffect, useRef, useState } from 'react'

export function useInView<T extends HTMLElement>(rootMargin = '200px') {
  const ref = useRef<T>(null)
  const supportsObserver = typeof window !== 'undefined' && 'IntersectionObserver' in window
  const [inView, setInView] = useState(!supportsObserver)
  const [hasBeenInView, setHasBeenInView] = useState(!supportsObserver)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setHasBeenInView(true)
      },
      { rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [rootMargin])

  return { ref, inView, hasBeenInView }
}

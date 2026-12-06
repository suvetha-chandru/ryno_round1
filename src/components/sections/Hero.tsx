import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react'
import { ArrowRight, CircleCheck, MapPin, Navigation } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useWebGLSupport } from '../../hooks/useWebGLSupport'
import { HeroFallback } from '../three/HeroFallback'
import './sections.css'

const CityScene = lazy(() => import('../three/CityScene'))

class SceneErrorBoundary extends Component<
  { children: ReactNode; onError: (error: Error) => void },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: Error, _info: ErrorInfo) {
    this.props.onError(error)
  }

  render() {
    return this.state.failed ? <HeroFallback /> : this.props.children
  }
}

export function Hero() {
  const { ref, inView } = useInView<HTMLElement>('1000px 0px')
  const reducedMotion = useReducedMotion()
  const webGLSupported = useWebGLSupport()
  const [tabVisible, setTabVisible] = useState(() => !document.hidden)
  const [canvasFailed, setCanvasFailed] = useState(false)
  const sceneRef = useRef<HTMLDivElement | null>(null)
  const scrollProgressRef = useRef(0)

  useEffect(() => {
    const update = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  useEffect(() => {
    if (!webGLSupported) console.info('[Hero] Static fallback: WebGL is unavailable.')
  }, [webGLSupported])

  useEffect(() => {
    if (reducedMotion) console.info('[Hero] Calm 3D mode enabled for reduced motion.')
  }, [reducedMotion])

  useEffect(() => {
    if (!inView) console.info('[Hero] 3D rendering paused: hero is off-screen.')
    else if (!tabVisible) console.info('[Hero] 3D rendering paused: browser tab is hidden.')
  }, [inView, tabVisible])

  useEffect(() => {
    const updateScroll = () => {
      const bounds = ref.current?.getBoundingClientRect()
      if (!bounds) return
      const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(bounds.height, 1)))
      scrollProgressRef.current = progress
      if (sceneRef.current) sceneRef.current.style.opacity = String(1 - progress * 0.82)
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [ref])

  const useFallback = !webGLSupported || canvasFailed
  const sceneActive = inView && tabVisible

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-heading">
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-scene" ref={sceneRef} aria-hidden="true">
        {useFallback ? (
          <HeroFallback />
        ) : (
          <SceneErrorBoundary
            onError={(error) => {
              console.info('[Hero] Static fallback: the 3D canvas encountered an error.', error)
              setCanvasFailed(true)
            }}
          >
            <Suspense fallback={<div className="scene-placeholder" />}>
              <CityScene
                active={sceneActive}
                reducedMotion={reducedMotion}
                scrollProgress={scrollProgressRef}
                onCanvasError={(error) => {
                  console.info('[Hero] Static fallback: the WebGL context was lost.', error)
                  setCanvasFailed(true)
                }}
              />
            </Suspense>
          </SceneErrorBoundary>
        )}
        {!useFallback && (
          <div className="hero-glass-chips" aria-hidden="true">
            <span className="hero-glass-chip chip-match">Order matched in 48 s</span>
            <span className="hero-glass-chip chip-time">On time 94.6%</span>
          </div>
        )}
      </div>

      <div className="hero-inner shell">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.55, ease: 'easeOut' }}
        >
          <p className="hero-eyebrow">
            <span /> Bengaluru delivery, simplified
          </p>
          <motion.h1
            id="hero-heading"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.12 } } }}
          >
            {["Bengaluru's", 'goods, moving in', 'real time.'].map((line, index) => (
              <motion.span
                key={line}
                className="hero-title-line"
                variants={{
                  hidden: { opacity: 0, y: reducedMotion ? 0 : 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: reducedMotion ? 0.18 : 0.5,
                      delay: reducedMotion ? index * 0.04 : 0,
                    },
                  },
                }}
              >
                {index === 2 ? <span className="hero-keyword">{line}</span> : line}
              </motion.span>
            ))}
          </motion.h1>
          <p className="hero-subline">
            Book a suitable vehicle, see the fare upfront and typically track your delivery as it
            moves across the city.
          </p>
          <div className="hero-actions">
            <motion.a
              className="button button-primary"
              href="#business"
              whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
            >
              Book a delivery <ArrowRight size={18} />
            </motion.a>
            <motion.a
              className="button button-secondary"
              href="#ops-pulse"
              whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
            >
              See live ops
            </motion.a>
          </div>
          <motion.p
            className="hero-stats"
            aria-label="Illustrative sample network signals: 48 seconds to match, 94.6 percent on time, 81 percent fleet utilisation"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.18 : 0.4, delay: reducedMotion ? 0 : 0.32 }}
          >
            <strong>Sample:</strong> 48 s match · 94.6% on time · 81% utilisation
          </motion.p>
          <ul className="trust-chips" aria-label="Service highlights">
            <li>
              <CircleCheck size={16} /> Fare shown upfront
            </li>
            <li>
              <Navigation size={16} /> Live tracking
            </li>
            <li>
              <MapPin size={16} /> Verified drivers
            </li>
          </ul>
          <svg className="hero-route-doodle" viewBox="0 0 310 38" aria-hidden="true">
            <motion.path
              d="M3 19H68C92 19 91 5 116 5h54c20 0 18 28 42 28h92"
              fill="none"
              stroke="var(--mint)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="4 7"
              initial={{ pathLength: 0.2, opacity: 0.35 }}
              animate={
                reducedMotion
                  ? { pathLength: 1, opacity: 0.65 }
                  : { pathLength: [0.2, 1], opacity: [0.35, 0.8, 0.35] }
              }
              transition={
                reducedMotion
                  ? { duration: 0.18 }
                  : { duration: 5.2, ease: 'easeInOut', repeat: Infinity }
              }
            />
            <circle cx="298" cy="33" r="3" fill="var(--accent)" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}

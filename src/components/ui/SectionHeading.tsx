import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface SectionHeadingProps {
  id?: string
  eyebrow: string
  title: string
  subtitle: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.header
      className={`section-heading section-heading-${align}`}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.55, ease: 'easeOut' }}
    >
      <p className="section-eyebrow">
        <span aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id}>{title}</h2>
      <p className="section-subtitle">{subtitle}</p>
    </motion.header>
  )
}

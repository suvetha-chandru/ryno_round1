import type { ReactNode } from 'react'

interface ChartCardProps {
  title: string
  caption: string
  summary: string
  children: ReactNode
  actions?: ReactNode
  className?: string
}

export function ChartCard({
  title,
  caption,
  summary,
  children,
  actions,
  className = '',
}: ChartCardProps) {
  return (
    <article className={`chart-card ${className}`} role="group" aria-label={`${title}. ${summary}`}>
      <header className="chart-card-header">
        <div>
          <h3>{title}</h3>
          <p>{caption}</p>
        </div>
        {actions}
      </header>
      {children}
    </article>
  )
}

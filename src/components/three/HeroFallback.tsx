import { useTheme } from '../theme/ThemeContext'

export function HeroFallback() {
  const { theme } = useTheme()
  const accent = theme === 'dark' ? '#8B93FF' : '#4F46E5'
  const pin = theme === 'dark' ? '#FBBF24' : '#2EC4A0'

  return (
    <svg
      className="hero-fallback"
      viewBox="0 0 900 620"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="900" height="620" fill={theme === 'dark' ? '#171832' : '#EEF0FF'} />
      <g
        opacity={theme === 'dark' ? '.8' : '.82'}
        fill={theme === 'dark' ? '#292B50' : '#FFFFFF'}
        stroke="var(--border)"
      >
        {[
          [110, 90, 90, 180],
          [230, 50, 110, 150],
          [390, 110, 90, 130],
          [520, 55, 130, 210],
          [700, 100, 80, 160],
          [680, 310, 140, 115],
          [510, 350, 100, 150],
          [330, 330, 120, 130],
          [145, 310, 120, 170],
        ].map(([x, y, w, h], index) => (
          <rect key={index} x={x} y={y} width={w} height={h} rx="6" />
        ))}
      </g>
      <g fill="none" stroke={accent} strokeWidth="5" opacity=".9">
        <path d="M0 260H260L390 390H900" />
        <path d="M180 620V430L310 300H900" />
        <path d="M510 0V180L700 360H900" />
      </g>
      {[
        [260, 260],
        [390, 390],
        [700, 360],
      ].map(([cx, cy], index) => (
        <g key={index}>
          <circle cx={cx} cy={cy} r="16" fill={pin} opacity=".25" />
          <circle cx={cx} cy={cy} r="7" fill={pin} />
        </g>
      ))}
      <g fill={accent}>
        <rect x="150" y="248" width="30" height="12" rx="6" />
        <rect x="365" y="378" width="44" height="14" rx="5" />
        <rect x="675" y="348" width="38" height="18" rx="5" />
      </g>
    </svg>
  )
}

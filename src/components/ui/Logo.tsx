export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className="brand" href="#top" aria-label="Ryno Mobility concept home">
      <svg width="38" height="38" viewBox="0 0 38 38" role="img" aria-label="Ryno route pin mark">
        <path
          d="M19 2C11.8 2 6 7.8 6 15c0 9.7 13 21 13 21s13-11.3 13-21C32 7.8 26.2 2 19 2Z"
          fill="var(--accent)"
        />
        <path
          d="M12.5 18.5c3.2-5.8 9.8-7.8 13-3.2-2.8 1.2-4.7 3.2-5.7 6.2-2.2-.7-4.6-1.7-7.3-3Z"
          fill="var(--accent-contrast)"
        />
      </svg>
      {!compact && (
        <span>
          <strong>RYNO</strong>
          <small>MOBILITY</small>
        </span>
      )}
    </a>
  )
}

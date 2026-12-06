import type { VehicleType } from '../../data/fleet'

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g className="vehicle-wheel">
      <circle cx={cx} cy={cy} r={r} fill="var(--surface)" stroke="var(--text)" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r * 0.3} fill="var(--mint)" />
      <path
        d={`M${cx - r * 0.65} ${cy}h${r * 1.3}M${cx} ${cy - r * 0.65}v${r * 1.3}`}
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  )
}

export function VehicleIllustration({ type }: { type: VehicleType }) {
  const common = { fill: 'var(--accent)', stroke: 'var(--text)', strokeWidth: 2 }
  return (
    <svg
      className="vehicle-illustration"
      viewBox="0 0 240 150"
      role="img"
      aria-label={`${type} vehicle illustration`}
    >
      <path d="M18 124H222" stroke="var(--border)" strokeWidth="3" strokeLinecap="round" />
      {type === 'bike' && (
        <>
          <Wheel cx={78} cy={112} r={23} />
          <Wheel cx={166} cy={112} r={23} />
          <path d="M78 112l30-40h28l30 40M108 72l20 40" fill="none" {...common} />
          <rect x="137" y="56" width="32" height="25" rx="7" fill="var(--surface-2)" {...common} />
        </>
      )}
      {type === 'three' && (
        <>
          <rect x="48" y="52" width="92" height="60" rx="8" fill="var(--surface-2)" {...common} />
          <path d="M140 76h35l19 36h-54z" fill="var(--accent)" {...common} />
          <Wheel cx={78} cy={112} r={20} />
          <Wheel cx={170} cy={112} r={20} />
        </>
      )}
      {type === 'mini' && (
        <>
          <rect x="38" y="48" width="112" height="64" rx="7" fill="var(--surface-2)" {...common} />
          <path d="M150 76h38l20 36h-58z" fill="var(--accent)" {...common} />
          <Wheel cx={74} cy={112} r={18} />
          <Wheel cx={178} cy={112} r={18} />
        </>
      )}
      {type === 'truck' && (
        <>
          <rect x="26" y="38" width="130" height="74" rx="8" fill="var(--surface-2)" {...common} />
          <path d="M156 70h42l24 42h-66z" fill="var(--accent)" {...common} />
          <Wheel cx={68} cy={112} r={20} />
          <Wheel cx={190} cy={112} r={20} />
        </>
      )}
      <circle cx="212" cy="30" r="5" fill="var(--warn)" />
    </svg>
  )
}

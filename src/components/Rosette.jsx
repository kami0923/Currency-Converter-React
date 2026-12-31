import { memo } from 'react'
import { seedOf } from '../lib/currencies'

const STEPS = 360

// The interlaced line work printed on banknotes, drawn from the currency code,
// so each currency always has the same pattern of its own.
function linesFor(code) {
  const seed = seedOf(code)
  const petals = 7 + (seed % 8)
  const inner = 3 + (seed % 5)
  const lines = []
  for (let ring = 0; ring < 14; ring++) {
    const phase = (ring / 14) * Math.PI * 2
    let d = ''
    for (let i = 0; i <= STEPS; i++) {
      const t = (i / STEPS) * Math.PI * 2
      const r = 62 + 24 * Math.sin(petals * t + phase) + 12 * Math.cos(inner * t - phase)
      d += `${i ? 'L' : 'M'}${(100 + r * Math.cos(t)).toFixed(1)} ${(100 + r * Math.sin(t)).toFixed(1)}`
    }
    lines.push(d)
  }
  return lines
}

function Rosette({ code, className = '' }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {linesFor(code).map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#fff" strokeWidth="0.35" />
      ))}
    </svg>
  )
}

export default memo(Rosette)

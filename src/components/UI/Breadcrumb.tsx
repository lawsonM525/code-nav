'use client'

import { COLORS } from '@/styles/colors'

interface BreadcrumbProps {
  path: string[]
  onNavigate: (index: number) => void
}

export default function Breadcrumb({ path, onNavigate }: BreadcrumbProps) {
  return (
    <div
      className="fixed top-4 left-4 z-50"
      style={{
        fontFamily: 'IBM Plex Mono, Courier New, monospace',
        fontSize: 12,
      }}
    >
      <span
        style={{ color: COLORS.terminalGreenDim, cursor: 'pointer' }}
        onClick={() => onNavigate(-1)}
      >
        [ROOT]
      </span>
      {path.map((segment, i) => (
        <span key={i}>
          <span style={{ color: COLORS.textSecondary }}>{' > '}</span>
          <span
            style={{
              color: i === path.length - 1 ? COLORS.terminalGreen : COLORS.terminalGreenDim,
              cursor: 'pointer',
            }}
            onClick={() => onNavigate(i)}
          >
            [{segment.toUpperCase()}]
          </span>
        </span>
      ))}
    </div>
  )
}

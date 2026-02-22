'use client'

import { useState, useEffect } from 'react'
import { COLORS } from '@/styles/colors'
import { getLoadingMessage } from '@/lib/vibes'

export default function LoadingSpinner() {
  const [frame, setFrame] = useState(0)
  const [message, setMessage] = useState(getLoadingMessage())

  useEffect(() => {
    const chars = ['|', '/', '-', '\\']
    const interval = setInterval(() => {
      setFrame((f) => (f + 1) % chars.length)
    }, 150)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(getLoadingMessage())
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center gap-4 py-20">
      <div
        style={{
          color: COLORS.terminalGreen,
          fontFamily: 'IBM Plex Mono, Courier New, monospace',
          fontSize: 24,
          textShadow: `0 0 5px ${COLORS.terminalGreen}`,
        }}
      >
        {['|', '/', '-', '\\'][frame]}
      </div>
      <p
        style={{
          color: COLORS.terminalGreenDim,
          fontFamily: 'IBM Plex Mono, Courier New, monospace',
          fontSize: 12,
        }}
      >
        {message}
      </p>
    </div>
  )
}

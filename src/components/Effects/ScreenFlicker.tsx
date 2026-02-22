'use client'

import { useState, useEffect } from 'react'

export default function ScreenFlicker() {
  const [flicker, setFlicker] = useState(false)

  useEffect(() => {
    function triggerFlicker() {
      setFlicker(true)
      setTimeout(() => setFlicker(false), 50)

      // Random delay between 4-12 seconds
      const next = 4000 + Math.random() * 8000
      setTimeout(triggerFlicker, next)
    }

    const timeout = setTimeout(triggerFlicker, 5000)
    return () => clearTimeout(timeout)
  }, [])

  if (!flicker) return null

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30"
      style={{
        backgroundColor: 'rgba(0, 255, 0, 0.02)',
      }}
    />
  )
}

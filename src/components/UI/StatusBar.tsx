'use client'

import { useState, useEffect } from 'react'
import { COLORS } from '@/styles/colors'
import { getRandomIdleMessage } from '@/lib/vibes'

interface StatusBarProps {
  totalFiles: number
  totalFolders: number
  repoName: string
}

export default function StatusBar({ totalFiles, totalFolders, repoName }: StatusBarProps) {
  const [idleMsg, setIdleMsg] = useState('')

  useEffect(() => {
    setIdleMsg(getRandomIdleMessage())
    const interval = setInterval(() => {
      setIdleMsg(getRandomIdleMessage())
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className="fixed bottom-0 left-0 right-0 flex items-center justify-between px-4 py-2 z-50"
      style={{
        backgroundColor: COLORS.bgDark,
        borderTop: `1px solid ${COLORS.terminalGreenDim}`,
        fontFamily: 'IBM Plex Mono, Courier New, monospace',
        fontSize: 11,
      }}
    >
      <span style={{ color: COLORS.terminalGreen }}>
        [ SCAN COMPLETE ] {repoName.toUpperCase()} | FOLDERS: {totalFolders} | FILES: {totalFiles}
      </span>
      <span style={{ color: COLORS.textSecondary }}>
        {idleMsg}
      </span>
    </div>
  )
}

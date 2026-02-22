'use client'

import { useState } from 'react'
import { COLORS } from '@/styles/colors'
import { ERROR_MESSAGES } from '@/lib/vibes'

interface RepoInputProps {
  onSubmit: (owner: string, repo: string) => void
  loading: boolean
}

export default function RepoInput({ onSubmit, loading }: RepoInputProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    const cleaned = value.trim().replace(/\/$/, '')
    const urlMatch = cleaned.match(/github\.com\/([^\/]+)\/([^\/\s#?]+)/)
    const shortMatch = cleaned.match(/^([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)$/)

    const match = urlMatch || shortMatch
    if (!match) {
      setError(ERROR_MESSAGES.invalidUrl)
      return
    }

    const owner = match[1]
    const repo = match[2].replace(/\.git$/, '')
    onSubmit(owner, repo)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-2">
        <span style={{ color: COLORS.terminalGreen, fontFamily: 'IBM Plex Mono, Courier New, monospace', fontSize: 14 }}>
          {'>'}_
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="owner/repo or github.com/owner/repo"
          disabled={loading}
          className="flex-1 bg-transparent border-b outline-none px-2 py-1"
          style={{
            color: COLORS.terminalGreen,
            borderColor: COLORS.terminalGreenDim,
            fontFamily: 'IBM Plex Mono, Courier New, monospace',
            fontSize: 14,
            caretColor: COLORS.terminalGreen,
          }}
        />
        <button
          type="submit"
          disabled={loading || !value.trim()}
          className="px-4 py-1 text-xs tracking-wider"
          style={{
            fontFamily: 'IBM Plex Mono, Courier New, monospace',
            color: loading ? COLORS.textSecondary : COLORS.bgDark,
            backgroundColor: loading ? 'transparent' : COLORS.terminalGreen,
            border: `1px solid ${loading ? COLORS.textSecondary : COLORS.terminalGreen}`,
            cursor: loading ? 'wait' : 'pointer',
          }}
        >
          {loading ? 'SCANNING...' : '[SCAN REPO]'}
        </button>
      </div>
      {error && (
        <p style={{
          color: COLORS.iconRed,
          fontFamily: 'IBM Plex Mono, Courier New, monospace',
          fontSize: 12,
          marginTop: 4,
        }}>
          {error}
        </p>
      )}
    </form>
  )
}

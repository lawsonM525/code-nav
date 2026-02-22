'use client'

import { useCallback } from 'react'
import dynamic from 'next/dynamic'
import { COLORS } from '@/styles/colors'
import { useCodebaseStore } from '@/store/codebaseStore'
import { fetchRepoTree } from '@/lib/github'
import { buildCodebaseData } from '@/lib/parser'
import RepoInput from '@/components/UI/RepoInput'
import LoadingSpinner from '@/components/UI/LoadingSpinner'
import StatusBar from '@/components/UI/StatusBar'
import Scanlines from '@/components/Effects/Scanlines'
import ScreenFlicker from '@/components/Effects/ScreenFlicker'

// Dynamic import for Konva (requires window)
const CodebaseCanvas = dynamic(() => import('@/components/Canvas/CodebaseCanvas'), {
  ssr: false,
})

export default function Home() {
  const { codebase, loading, error, setCodebase, setLoading, setError, reset } =
    useCodebaseStore()

  const handleScan = useCallback(
    async (owner: string, repo: string) => {
      reset()
      setLoading(true)

      try {
        const paths = await fetchRepoTree(owner, repo)
        const data = buildCodebaseData(owner, repo, paths)
        setCodebase(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'something went wrong ngl')
      } finally {
        setLoading(false)
      }
    },
    [reset, setLoading, setCodebase, setError]
  )

  return (
    <main className="relative w-screen h-screen" style={{ backgroundColor: COLORS.bgDark }}>
      {/* CRT Effects */}
      <Scanlines />
      <ScreenFlicker />

      {/* Landing / Input State */}
      {!codebase && !loading && (
        <div className="flex flex-col items-center justify-center h-full gap-8 px-4 relative z-10">
          {/* Title */}
          <div className="text-center">
            <h1
              className="text-4xl tracking-widest mb-2"
              style={{
                color: COLORS.terminalGreen,
                fontFamily: 'IBM Plex Mono, Courier New, monospace',
                textShadow: `0 0 10px ${COLORS.terminalGreen}, 0 0 20px ${COLORS.terminalGreenDim}`,
              }}
            >
              CODE NAV
            </h1>
            <p
              className="text-sm tracking-wide"
              style={{
                color: COLORS.textSecondary,
                fontFamily: 'IBM Plex Mono, Courier New, monospace',
              }}
            >
              {'// codebase visualization tool'}
            </p>
            <p
              className="text-xs mt-1"
              style={{
                color: COLORS.terminalGreenDim,
                fontFamily: 'IBM Plex Mono, Courier New, monospace',
              }}
            >
              drop a github repo and see what&apos;s really going on
            </p>
          </div>

          {/* Repo Input */}
          <RepoInput onSubmit={handleScan} loading={loading} />

          {/* Error */}
          {error && (
            <p
              className="text-sm"
              style={{
                color: COLORS.iconRed,
                fontFamily: 'IBM Plex Mono, Courier New, monospace',
              }}
            >
              {error}
            </p>
          )}

          {/* ASCII art hint */}
          <pre
            className="text-center mt-8"
            style={{
              color: COLORS.terminalGreenDim,
              fontFamily: 'IBM Plex Mono, Courier New, monospace',
              fontSize: 10,
              opacity: 0.4,
            }}
          >
{`  ┌──────────┐     ┌──────────┐
  │ src/     │────▶│ lib/     │
  │ [12]     │     │ [8]      │
  └──────────┘     └──────────┘
       │
       ▼
  ┌──────────┐
  │components│
  │ [23]     │
  └──────────┘`}
          </pre>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center h-full relative z-10">
          <LoadingSpinner />
        </div>
      )}

      {/* Canvas View */}
      {codebase && !loading && (
        <>
          {/* Back button */}
          <button
            onClick={reset}
            className="fixed top-4 right-4 z-50 px-3 py-1 text-xs"
            style={{
              fontFamily: 'IBM Plex Mono, Courier New, monospace',
              color: COLORS.textSecondary,
              border: `1px solid ${COLORS.textSecondary}`,
              backgroundColor: COLORS.bgDark,
              cursor: 'pointer',
            }}
          >
            [NEW SCAN]
          </button>

          {/* Repo name */}
          <div
            className="fixed top-4 left-4 z-50"
            style={{
              fontFamily: 'IBM Plex Mono, Courier New, monospace',
              fontSize: 12,
              color: COLORS.terminalGreen,
              textShadow: `0 0 4px ${COLORS.terminalGreen}`,
            }}
          >
            {'>'} {codebase.owner}/{codebase.repo}
          </div>

          <CodebaseCanvas />

          <StatusBar
            totalFiles={codebase.stats.totalFiles}
            totalFolders={codebase.stats.totalFolders}
            repoName={`${codebase.owner}/${codebase.repo}`}
          />
        </>
      )}
    </main>
  )
}

'use client'

import { Group, Rect, Text, Line } from 'react-konva'
import { COLORS } from '@/styles/colors'
import { RoomData, FileNode } from '@/lib/types'
import { getVibeCheck, getFileCountReaction, getFolderVibe } from '@/lib/vibes'

interface AnalysisWindowProps {
  room: RoomData
  x: number
  y: number
  onClose: () => void
}

function countFilesRecursive(node: FileNode): number {
  if (node.type === 'file') return 1
  return (node.children || []).reduce((s, c) => s + countFilesRecursive(c), 0)
}

function getAllFiles(node: FileNode): FileNode[] {
  if (node.type === 'file') return [node]
  return (node.children || []).flatMap(getAllFiles)
}

function getSubfolders(node: FileNode): FileNode[] {
  return (node.children || []).filter((c) => c.type === 'folder')
}

export default function AnalysisWindow({ room, x, y, onClose }: AnalysisWindowProps) {
  const windowWidth = 360
  const allFiles = getAllFiles(room.folder)
  const subfolders = getSubfolders(room.folder)
  const directFiles = (room.folder.children || []).filter((c) => c.type === 'file')
  const totalFiles = allFiles.length
  const vibeCheck = getVibeCheck(totalFiles, 0)

  // Build content lines
  const lines: { text: string; color: string; indent: number }[] = []

  // Vibe check header
  lines.push({ text: `// ${vibeCheck}`, color: COLORS.textSecondary, indent: 0 })
  lines.push({ text: '', color: COLORS.textSecondary, indent: 0 })

  // Stats section
  lines.push({ text: 'THE STATS:', color: COLORS.terminalGreen, indent: 0 })
  lines.push({
    text: `Files: ${totalFiles} (${getFileCountReaction(totalFiles)})`,
    color: COLORS.textWhite,
    indent: 1,
  })
  lines.push({
    text: `Direct files: ${directFiles.length}`,
    color: COLORS.textWhite,
    indent: 1,
  })
  lines.push({
    text: `Subfolders: ${subfolders.length}`,
    color: COLORS.textWhite,
    indent: 1,
  })
  lines.push({ text: '', color: COLORS.textSecondary, indent: 0 })

  // File types breakdown
  const extCounts: Record<string, number> = {}
  for (const f of allFiles) {
    const ext = f.extension || 'other'
    extCounts[ext] = (extCounts[ext] || 0) + 1
  }
  const sortedExts = Object.entries(extCounts).sort((a, b) => b[1] - a[1])

  lines.push({ text: 'FILE TYPES:', color: COLORS.terminalGreen, indent: 0 })
  for (const [ext, count] of sortedExts.slice(0, 6)) {
    lines.push({ text: `${ext}: ${count}`, color: COLORS.textWhite, indent: 1 })
  }
  lines.push({ text: '', color: COLORS.textSecondary, indent: 0 })

  // Subfolders
  if (subfolders.length > 0) {
    lines.push({ text: 'SUBFOLDERS:', color: COLORS.terminalGreen, indent: 0 })
    for (const sf of subfolders.slice(0, 8)) {
      const sfCount = countFilesRecursive(sf)
      const sfVibe = getFolderVibe(sf.name)
      lines.push({
        text: `> ${sf.name}/ (${sfCount} files) // ${sfVibe.vibe}`,
        color: COLORS.terminalGreenDim,
        indent: 1,
      })
    }
    if (subfolders.length > 8) {
      lines.push({
        text: `... and ${subfolders.length - 8} more`,
        color: COLORS.textSecondary,
        indent: 1,
      })
    }
  }

  const lineHeight = 15
  const headerHeight = 36
  const contentPadding = 12
  const windowHeight = headerHeight + contentPadding * 2 + lines.length * lineHeight + 20

  return (
    <Group x={x} y={y} draggable>
      {/* Window background */}
      <Rect
        width={windowWidth}
        height={windowHeight}
        fill={COLORS.bgWindow}
        stroke={COLORS.borderCyan}
        strokeWidth={2}
        shadowColor={COLORS.borderCyan}
        shadowBlur={8}
        cornerRadius={0}
      />

      {/* Title bar */}
      <Rect
        width={windowWidth}
        height={headerHeight}
        fill={COLORS.bgWindowAlt}
        stroke={COLORS.borderCyan}
        strokeWidth={1}
      />

      <Text
        x={12}
        y={10}
        text={`> ${room.name.toUpperCase()} ANALYSIS`}
        fontSize={12}
        fontFamily="IBM Plex Mono, Courier New, monospace"
        fill={COLORS.textWhite}
        fontStyle="bold"
      />

      {/* Close button */}
      <Text
        x={windowWidth - 28}
        y={10}
        text="[X]"
        fontSize={12}
        fontFamily="IBM Plex Mono, Courier New, monospace"
        fill={COLORS.iconRed}
        onClick={onClose}
        onTap={onClose}
      />

      {/* Separator */}
      <Line
        points={[0, headerHeight, windowWidth, headerHeight]}
        stroke={COLORS.borderCyan}
        strokeWidth={1}
      />

      {/* Content */}
      {lines.map((line, i) => (
        <Text
          key={i}
          x={contentPadding + line.indent * 12}
          y={headerHeight + contentPadding + i * lineHeight}
          text={line.text}
          fontSize={10}
          fontFamily="IBM Plex Mono, Courier New, monospace"
          fill={line.color}
          width={windowWidth - contentPadding * 2 - line.indent * 12}
          ellipsis={true}
          wrap="none"
        />
      ))}
    </Group>
  )
}

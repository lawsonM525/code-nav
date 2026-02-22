'use client'

import { Group, Rect, Line, Text } from 'react-konva'
import { COLORS } from '@/styles/colors'
import { RoomData } from '@/lib/types'
import { getFolderVibe, getFileCountReaction } from '@/lib/vibes'

interface RoomProps {
  room: RoomData
  isSelected: boolean
  onClick: () => void
  onDblClick: () => void
}

export default function Room({ room, isSelected, onClick, onDblClick }: RoomProps) {
  const { x, y, width, height, name, fileCount } = room
  const { vibe } = getFolderVibe(name)
  const bracketSize = 12
  const borderColor = isSelected ? COLORS.borderCyan : COLORS.terminalGreenDim

  // Corner bracket points
  const corners = [
    // Top-left
    { points: [0, bracketSize, 0, 0, bracketSize, 0] },
    // Top-right
    { points: [width - bracketSize, 0, width, 0, width, bracketSize] },
    // Bottom-left
    { points: [0, height - bracketSize, 0, height, bracketSize, height] },
    // Bottom-right
    { points: [width - bracketSize, height, width, height, width, height - bracketSize] },
  ]

  return (
    <Group x={x} y={y} onClick={onClick} onDblClick={onDblClick} onTap={onClick} onDblTap={onDblClick}>
      {/* Room background */}
      <Rect
        width={width}
        height={height}
        fill={isSelected ? '#0a1a0a' : '#0a0a0a'}
        stroke={borderColor}
        strokeWidth={1}
        dash={[5, 5]}
        shadowColor={COLORS.terminalGreen}
        shadowBlur={isSelected ? 6 : 2}
        opacity={0.9}
      />

      {/* Corner brackets */}
      {corners.map((corner, i) => (
        <Line
          key={i}
          points={corner.points}
          stroke={isSelected ? COLORS.borderCyan : COLORS.terminalGreen}
          strokeWidth={2}
        />
      ))}

      {/* Folder label */}
      <Text
        x={10}
        y={-20}
        text={`> ${name.toUpperCase()}`}
        fontSize={12}
        fontFamily="IBM Plex Mono, Courier New, monospace"
        fill={COLORS.terminalGreen}
        shadowColor={COLORS.terminalGreen}
        shadowBlur={3}
      />

      {/* Vibe subtitle */}
      <Text
        x={10}
        y={-6}
        text={`// ${vibe}`}
        fontSize={9}
        fontFamily="IBM Plex Mono, Courier New, monospace"
        fill={COLORS.textSecondary}
      />

      {/* File count badge */}
      <Text
        x={width - 10}
        y={-20}
        text={`[${fileCount}]`}
        fontSize={11}
        fontFamily="IBM Plex Mono, Courier New, monospace"
        fill={COLORS.borderCyan}
        align="right"
        width={60}
      />

      {/* File count reaction inside room */}
      <Text
        x={10}
        y={12}
        text={`${fileCount} files (${getFileCountReaction(fileCount)})`}
        fontSize={10}
        fontFamily="IBM Plex Mono, Courier New, monospace"
        fill={COLORS.textSecondary}
      />

      {/* File preview list (first few files) */}
      {(room.folder.children || [])
        .filter((c) => c.type === 'file')
        .slice(0, Math.floor((height - 50) / 14))
        .map((file, i) => (
          <Text
            key={file.path}
            x={14}
            y={30 + i * 14}
            text={`${getFileIcon(file.extension)} ${file.name}`}
            fontSize={10}
            fontFamily="IBM Plex Mono, Courier New, monospace"
            fill={COLORS.terminalGreenDim}
            width={width - 28}
            ellipsis={true}
            wrap="none"
          />
        ))}

      {/* Subfolder indicators */}
      {(room.folder.children || [])
        .filter((c) => c.type === 'folder')
        .length > 0 && (
        <Text
          x={10}
          y={height - 20}
          text={`[${(room.folder.children || []).filter((c) => c.type === 'folder').length} subfolders - dblclick to explore]`}
          fontSize={9}
          fontFamily="IBM Plex Mono, Courier New, monospace"
          fill={COLORS.textSecondary}
        />
      )}
    </Group>
  )
}

function getFileIcon(ext?: string): string {
  switch (ext) {
    case '.tsx':
    case '.jsx':
      return '>'
    case '.ts':
    case '.js':
      return '>'
    case '.css':
    case '.scss':
      return '#'
    case '.json':
      return '{'
    case '.md':
      return '*'
    default:
      return '-'
  }
}

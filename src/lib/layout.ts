import { FileNode, RoomData } from './types'

function countFiles(node: FileNode): number {
  if (node.type === 'file') return 1
  return (node.children || []).reduce((sum, child) => sum + countFiles(child), 0)
}

export function layoutRooms(root: FileNode, canvasWidth: number, canvasHeight: number): RoomData[] {
  const topLevelFolders = (root.children || []).filter((c) => c.type === 'folder')
  const topLevelFiles = (root.children || []).filter((c) => c.type === 'file')

  // Include a virtual "root files" room if there are loose files
  const items: { folder: FileNode; fileCount: number }[] = topLevelFolders.map((f) => ({
    folder: f,
    fileCount: countFiles(f),
  }))

  if (topLevelFiles.length > 0) {
    items.push({
      folder: {
        name: 'root files',
        type: 'folder',
        path: '',
        children: topLevelFiles,
      },
      fileCount: topLevelFiles.length,
    })
  }

  if (items.length === 0) return []

  // Sort by file count descending so large folders are placed first
  items.sort((a, b) => b.fileCount - a.fileCount)

  const cols = Math.ceil(Math.sqrt(items.length))
  const rows = Math.ceil(items.length / cols)

  const padding = 40
  const gap = 30

  const totalGapX = gap * (cols - 1)
  const totalGapY = gap * (rows - 1)
  const cellWidth = (canvasWidth - padding * 2 - totalGapX) / cols
  const cellHeight = (canvasHeight - padding * 2 - totalGapY) / rows

  // Min and max sizes for rooms
  const minSize = 120
  const maxFileCount = Math.max(...items.map((i) => i.fileCount))

  return items.map((item, i) => {
    const row = Math.floor(i / cols)
    const col = i % cols

    // Scale room size based on file count within cell
    const scale = maxFileCount > 0 ? 0.5 + 0.5 * (item.fileCount / maxFileCount) : 0.75
    const width = Math.max(minSize, cellWidth * scale)
    const height = Math.max(minSize, cellHeight * scale)

    // Center within cell
    const cellX = padding + col * (cellWidth + gap)
    const cellY = padding + row * (cellHeight + gap)
    const x = cellX + (cellWidth - width) / 2
    const y = cellY + (cellHeight - height) / 2

    return {
      x,
      y,
      width,
      height,
      name: item.folder.name,
      folder: item.folder,
      fileCount: item.fileCount,
    }
  })
}

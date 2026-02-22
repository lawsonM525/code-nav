export interface FileNode {
  name: string
  type: 'file' | 'folder'
  path: string
  children?: FileNode[]
  size?: number
  imports?: string[]
  importedBy?: string[]
  extension?: string
}

export interface CodebaseData {
  owner: string
  repo: string
  root: FileNode
  stats: {
    totalFiles: number
    totalFolders: number
  }
}

export interface Dependency {
  from: string
  to: string
  type: 'import' | 'export'
}

export interface HotFile {
  path: string
  importCount: number
}

export interface Issue {
  type: 'circular' | 'orphan' | 'large-file'
  paths: string[]
  severity: 'warning' | 'error'
}

export interface RoomData {
  x: number
  y: number
  width: number
  height: number
  name: string
  folder: FileNode
  fileCount: number
}

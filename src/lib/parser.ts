import { FileNode, CodebaseData } from './types'

function getExtension(filename: string): string {
  const parts = filename.split('.')
  if (parts.length <= 1) return ''
  return '.' + parts.slice(1).join('.')
}

export function buildFileTree(paths: string[]): FileNode {
  const root: FileNode = {
    name: 'root',
    type: 'folder',
    path: '',
    children: [],
  }

  for (const filePath of paths) {
    const parts = filePath.split('/')
    let current = root

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i]
      const isFile = i === parts.length - 1
      const currentPath = parts.slice(0, i + 1).join('/')

      if (isFile) {
        current.children!.push({
          name: part,
          type: 'file',
          path: currentPath,
          extension: getExtension(part),
        })
      } else {
        let folder = current.children!.find(
          (c) => c.name === part && c.type === 'folder'
        )
        if (!folder) {
          folder = {
            name: part,
            type: 'folder',
            path: currentPath,
            children: [],
          }
          current.children!.push(folder)
        }
        current = folder
      }
    }
  }

  return root
}

function countFiles(node: FileNode): number {
  if (node.type === 'file') return 1
  return (node.children || []).reduce((sum, child) => sum + countFiles(child), 0)
}

function countFolders(node: FileNode): number {
  if (node.type === 'file') return 0
  return 1 + (node.children || []).reduce((sum, child) => sum + countFolders(child), 0)
}

export function buildCodebaseData(
  owner: string,
  repo: string,
  paths: string[]
): CodebaseData {
  const root = buildFileTree(paths)

  return {
    owner,
    repo,
    root,
    stats: {
      totalFiles: countFiles(root),
      totalFolders: countFolders(root) - 1, // exclude root
    },
  }
}

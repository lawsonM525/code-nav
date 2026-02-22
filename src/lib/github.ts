import { ERROR_MESSAGES } from './vibes'

interface GitHubTreeItem {
  path: string
  mode: string
  type: 'blob' | 'tree'
  sha: string
  size?: number
  url: string
}

interface GitHubTreeResponse {
  sha: string
  url: string
  tree: GitHubTreeItem[]
  truncated: boolean
}

const IGNORED_PATHS = [
  'node_modules',
  '.git',
  '.next',
  'dist',
  'build',
  '.cache',
  'coverage',
  '__pycache__',
  '.venv',
  'vendor',
]

export function parseRepoUrl(input: string): { owner: string; repo: string } | null {
  const cleaned = input.trim().replace(/\/$/, '')

  // Try github.com/owner/repo format
  const urlMatch = cleaned.match(/github\.com\/([^\/]+)\/([^\/\s#?]+)/)
  if (urlMatch) {
    return { owner: urlMatch[1], repo: urlMatch[2].replace(/\.git$/, '') }
  }

  // Try owner/repo format
  const shortMatch = cleaned.match(/^([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)$/)
  if (shortMatch) {
    return { owner: shortMatch[1], repo: shortMatch[2] }
  }

  return null
}

async function tryFetchTree(owner: string, repo: string, branch: string): Promise<GitHubTreeResponse | null> {
  const url = `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`
  const res = await fetch(url)
  if (res.ok) return res.json()
  return null
}

export async function fetchRepoTree(owner: string, repo: string): Promise<string[]> {
  // Try common default branches
  let data: GitHubTreeResponse | null = null
  for (const branch of ['main', 'master', 'develop']) {
    data = await tryFetchTree(owner, repo, branch)
    if (data) break
  }

  if (!data) {
    // Check if repo exists at all
    const repoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`)
    if (repoRes.status === 404) throw new Error(ERROR_MESSAGES.repoNotFound)
    if (repoRes.status === 403) throw new Error(ERROR_MESSAGES.rateLimited)
    throw new Error(ERROR_MESSAGES.networkError)
  }

  const files = data.tree
    .filter((item) => item.type === 'blob')
    .filter((item) => !IGNORED_PATHS.some((ig) => item.path.startsWith(ig) || item.path.includes(`/${ig}/`)))
    .map((item) => item.path)

  if (files.length === 0) throw new Error(ERROR_MESSAGES.emptyRepo)
  if (files.length > 10000) throw new Error(ERROR_MESSAGES.tooLarge)

  return files
}

// Gen Z language layer - making Code Nav fun and informative

export const LOADING_MESSAGES = [
  "fr fr analyzing this codebase rn...",
  "no cap this repo is HUGE",
  "scanning files... this might take a sec bestie",
  "reading imports like it's tea",
  "mapping dependencies (we're so back)",
  "ngl this folder structure is wild",
  "lowkey scanning everything...",
  "vibes: immaculate. structure: questionable.",
  "caught in 4k: analyzing code",
  "we're cooking now",
]

export function getLoadingMessage() {
  return LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]
}

export const ERROR_MESSAGES = {
  invalidUrl: "bestie that's not a valid github url",
  repoNotFound: "repo not found... it's giving 404",
  rateLimited: "github said 'take a lap' (rate limited)",
  networkError: "wifi said no",
  emptyRepo: "this repo is... empty? it's giving abandoned project",
  tooLarge: "ngl this repo is TOO THICC (>10k files)",
}

export const FOLDER_VIBES: Record<string, { emoji: string; vibe: string }> = {
  components: { emoji: '>', vibe: 'the builders' },
  lib: { emoji: '>', vibe: 'utility belt' },
  utils: { emoji: '>', vibe: 'helper squad' },
  api: { emoji: '>', vibe: 'plug & play' },
  app: { emoji: '>', vibe: 'home base' },
  pages: { emoji: '>', vibe: 'the views' },
  styles: { emoji: '>', vibe: 'serving looks' },
  types: { emoji: '>', vibe: 'documentation nation' },
  hooks: { emoji: '>', vibe: 'react szn' },
  store: { emoji: '>', vibe: 'state management' },
  public: { emoji: '>', vibe: 'assets only' },
  tests: { emoji: '>', vibe: 'quality control' },
  __tests__: { emoji: '>', vibe: 'quality control' },
  src: { emoji: '>', vibe: 'the source' },
  config: { emoji: '>', vibe: 'setup szn' },
  middleware: { emoji: '>', vibe: 'the bouncer' },
  routes: { emoji: '>', vibe: 'the map' },
  models: { emoji: '>', vibe: 'data shapes' },
  services: { emoji: '>', vibe: 'the workers' },
  controllers: { emoji: '>', vibe: 'the directors' },
}

export function getFolderVibe(name: string) {
  return FOLDER_VIBES[name.toLowerCase()] || { emoji: '>', vibe: 'mystery box' }
}

export function getVibeCheck(fileCount: number, issueCount: number) {
  if (issueCount === 0 && fileCount < 20) return "it's giving clean code"
  if (issueCount === 0) return "no notes, actually"
  if (issueCount > 5) return "oh nah..."
  if (fileCount > 50) return "we got a lot going on"
  return "lowkey solid"
}

export function getFileCountReaction(count: number) {
  if (count <= 5) return 'smol'
  if (count <= 15) return 'bite-sized'
  if (count <= 30) return 'decent'
  if (count <= 60) return 'chunky'
  return 'THICC'
}

export const FILE_TYPE_VIBES: Record<string, { icon: string; vibe: string }> = {
  '.tsx': { icon: 'TSX', vibe: 'react energy' },
  '.ts': { icon: 'TS', vibe: 'typescript stan' },
  '.jsx': { icon: 'JSX', vibe: 'react classic' },
  '.js': { icon: 'JS', vibe: 'classic' },
  '.css': { icon: 'CSS', vibe: 'serving looks' },
  '.scss': { icon: 'SCSS', vibe: 'extra looks' },
  '.json': { icon: 'JSON', vibe: 'configs only' },
  '.md': { icon: 'MD', vibe: 'documentation' },
  '.py': { icon: 'PY', vibe: 'python vibes' },
  '.go': { icon: 'GO', vibe: 'speedy' },
  '.rs': { icon: 'RS', vibe: 'blazingly fast' },
  '.yaml': { icon: 'YAML', vibe: 'config szn' },
  '.yml': { icon: 'YML', vibe: 'config szn' },
}

export const STATUS_IDLE_MESSAGES = [
  "tip: double-click a room to zoom in bestie",
  "scroll to zoom, drag to pan",
  "click a room to see what's inside",
  "everything you see is a folder",
  "lines between rooms = import connections",
]

export function getRandomIdleMessage() {
  return STATUS_IDLE_MESSAGES[Math.floor(Math.random() * STATUS_IDLE_MESSAGES.length)]
}

import { create } from 'zustand'
import { CodebaseData, RoomData } from '@/lib/types'

interface CodebaseState {
  // Data
  codebase: CodebaseData | null
  rooms: RoomData[]

  // UI state
  loading: boolean
  error: string | null
  selectedRoom: RoomData | null
  zoomLevel: number
  currentPath: string[]

  // Actions
  setCodebase: (data: CodebaseData) => void
  setRooms: (rooms: RoomData[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setSelectedRoom: (room: RoomData | null) => void
  setZoomLevel: (level: number) => void
  pushPath: (segment: string) => void
  popPath: () => void
  resetPath: () => void
  reset: () => void
}

export const useCodebaseStore = create<CodebaseState>((set) => ({
  codebase: null,
  rooms: [],
  loading: false,
  error: null,
  selectedRoom: null,
  zoomLevel: 1,
  currentPath: [],

  setCodebase: (data) => set({ codebase: data, error: null }),
  setRooms: (rooms) => set({ rooms }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error, loading: false }),
  setSelectedRoom: (room) => set({ selectedRoom: room }),
  setZoomLevel: (level) => set({ zoomLevel: level }),
  pushPath: (segment) => set((s) => ({ currentPath: [...s.currentPath, segment] })),
  popPath: () => set((s) => ({ currentPath: s.currentPath.slice(0, -1) })),
  resetPath: () => set({ currentPath: [] }),
  reset: () => set({
    codebase: null,
    rooms: [],
    loading: false,
    error: null,
    selectedRoom: null,
    zoomLevel: 1,
    currentPath: [],
  }),
}))

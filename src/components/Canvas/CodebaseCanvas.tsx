'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { Stage, Layer } from 'react-konva'
import Konva from 'konva'
import { COLORS } from '@/styles/colors'
import { RoomData } from '@/lib/types'
import { layoutRooms } from '@/lib/layout'
import { useCodebaseStore } from '@/store/codebaseStore'
import Room from './Room'
import AnalysisWindow from './AnalysisWindow'

const CANVAS_WIDTH = 2400
const CANVAS_HEIGHT = 1600

export default function CodebaseCanvas() {
  const stageRef = useRef<Konva.Stage>(null)
  const { codebase, selectedRoom, setSelectedRoom, setRooms, rooms } = useCodebaseStore()
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 })
  const [stagePos, setStagePos] = useState({ x: 0, y: 0 })
  const [scale, setScale] = useState(1)

  // Set stage size on mount
  useEffect(() => {
    function updateSize() {
      setStageSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // Layout rooms when codebase changes
  useEffect(() => {
    if (!codebase) return
    const layouted = layoutRooms(codebase.root, CANVAS_WIDTH, CANVAS_HEIGHT)
    setRooms(layouted)
  }, [codebase, setRooms])

  // Zoom handler
  const handleWheel = useCallback((e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault()
    const stage = stageRef.current
    if (!stage) return

    const oldScale = stage.scaleX()
    const pointer = stage.getPointerPosition()
    if (!pointer) return

    const scaleBy = 1.08
    const direction = e.evt.deltaY < 0 ? 1 : -1
    const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy

    // Clamp zoom
    const clampedScale = Math.min(Math.max(newScale, 0.3), 3)

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    }

    setScale(clampedScale)
    setStagePos({
      x: pointer.x - mousePointTo.x * clampedScale,
      y: pointer.y - mousePointTo.y * clampedScale,
    })
  }, [])

  const handleRoomClick = useCallback((room: RoomData) => {
    setSelectedRoom(room)
  }, [setSelectedRoom])

  const handleDblClick = useCallback((room: RoomData) => {
    // Zoom into the room
    const stage = stageRef.current
    if (!stage) return

    const newScale = 1.5
    setScale(newScale)
    setStagePos({
      x: -room.x * newScale + stageSize.width / 2 - (room.width * newScale) / 2,
      y: -room.y * newScale + stageSize.height / 2 - (room.height * newScale) / 2,
    })
  }, [stageSize])

  return (
    <Stage
      ref={stageRef}
      width={stageSize.width}
      height={stageSize.height}
      draggable
      x={stagePos.x}
      y={stagePos.y}
      scaleX={scale}
      scaleY={scale}
      onWheel={handleWheel}
      onDragEnd={(e) => {
        setStagePos({ x: e.target.x(), y: e.target.y() })
      }}
      style={{ backgroundColor: COLORS.bgDark, cursor: 'grab' }}
    >
      {/* Rooms layer */}
      <Layer>
        {rooms.map((room) => (
          <Room
            key={room.name}
            room={room}
            isSelected={selectedRoom?.name === room.name}
            onClick={() => handleRoomClick(room)}
            onDblClick={() => handleDblClick(room)}
          />
        ))}
      </Layer>

      {/* Analysis window layer */}
      <Layer>
        {selectedRoom && (
          <AnalysisWindow
            room={selectedRoom}
            x={selectedRoom.x + selectedRoom.width + 20}
            y={selectedRoom.y}
            onClose={() => setSelectedRoom(null)}
          />
        )}
      </Layer>
    </Stage>
  )
}

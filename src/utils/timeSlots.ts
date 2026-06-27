export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function addOneHour(time: string): string {
  const total = timeToMinutes(time) + 60
  const h = Math.floor(total / 60)
  const m = total % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
}

export function sortTimeSlots(slots: string[]): string[] {
  return [...slots].sort((a, b) => timeToMinutes(a) - timeToMinutes(b))
}

export function areConsecutive(slots: string[]): boolean {
  if (slots.length <= 1) return true
  const sorted = sortTimeSlots(slots)
  for (let i = 1; i < sorted.length; i++) {
    if (timeToMinutes(sorted[i]) - timeToMinutes(sorted[i - 1]) !== 60) return false
  }
  return true
}

export function getEndTime(slots: string[]): string | null {
  if (slots.length === 0) return null
  const sorted = sortTimeSlots(slots)
  return addOneHour(sorted[sorted.length - 1])
}

export function formatTimeRange(slots: string[]): string {
  if (slots.length === 0) return '—'
  const sorted = sortTimeSlots(slots)
  const end = getEndTime(sorted)
  return `${sorted[0]} às ${end}`
}

export interface TimeSlotSelectionResult {
  selected: string[]
  error: string
  isValid: boolean
}

export function toggleTimeSlot(
  time: string,
  current: string[],
  occupied: string[]
): TimeSlotSelectionResult {
  if (occupied.includes(time)) {
    return { selected: current, error: '', isValid: current.length > 0 && areConsecutive(current) }
  }

  if (current.includes(time)) {
    const sorted = sortTimeSlots(current)
    const isEdge = time === sorted[0] || time === sorted[sorted.length - 1]
    if (!isEdge) {
      return { selected: current, error: 'Os horários devem ser consecutivos.', isValid: false }
    }
    const next = current.filter((t) => t !== time)
    return { selected: next, error: '', isValid: next.length > 0 }
  }

  if (current.length === 0) {
    return { selected: [time], error: '', isValid: true }
  }

  const sorted = sortTimeSlots(current)
  const min = timeToMinutes(sorted[0])
  const max = timeToMinutes(sorted[sorted.length - 1])
  const clicked = timeToMinutes(time)

  const isAdjacentBefore = clicked === min - 60
  const isAdjacentAfter = clicked === max + 60

  if (!isAdjacentBefore && !isAdjacentAfter) {
    return { selected: current, error: 'Os horários devem ser consecutivos.', isValid: false }
  }

  const next = sortTimeSlots([...current, time])

  if (!areConsecutive(next)) {
    return { selected: current, error: 'Os horários devem ser consecutivos.', isValid: false }
  }

  for (let i = 0; i < next.length - 1; i++) {
    const between = addOneHour(next[i])
    if (between !== next[i + 1] && occupied.includes(between)) {
      return { selected: current, error: 'Os horários devem ser consecutivos.', isValid: false }
    }
  }

  return { selected: next, error: '', isValid: true }
}

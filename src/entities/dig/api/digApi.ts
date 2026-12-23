import { apiFetch, type Track } from '@/shared/api'

export type DigPage = {
  items: Track[]
  nextOffset: number | null
}

export function digSimilarTracks(trackId: string, offset = 0): Promise<DigPage> {
  const params = new URLSearchParams({ offset: String(offset) })
  return apiFetch(`/tracks/${trackId}/dig?${params}`)
}

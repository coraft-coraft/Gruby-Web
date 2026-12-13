import { apiFetch, type Track } from '@/shared/api'

export function digSimilarTracks(trackId: string): Promise<Track[]> {
  return apiFetch(`/tracks/${trackId}/dig`)
}

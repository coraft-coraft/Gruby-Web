import { apiFetch } from './client'

export type Genre = {
  id: string
  name: string
  query: string
}

export type Track = {
  id: string
  name: string
  artist: string
  albumCover: string
  previewUrl?: string
}

export type SearchTracksResult = {
  items: Track[]
  total: number
  offset: number
  limit: number
}

export function getGenres(): Promise<Genre[]> {
  return apiFetch('/tracks/genres')
}

export function searchTracks(q: string, offset = 0): Promise<SearchTracksResult> {
  const params = new URLSearchParams({ q, offset: String(offset) })
  return apiFetch(`/tracks/search?${params}`)
}

export function getGenreTracks(genre: string, offset = 0): Promise<SearchTracksResult> {
  const params = new URLSearchParams({ genre, offset: String(offset) })
  return apiFetch(`/tracks/search?${params}`)
}

export function digSimilarTracks(id: string): Promise<Track[]> {
  return apiFetch(`/tracks/${id}/dig`)
}

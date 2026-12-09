import { apiFetch } from './client'

export type TrackImage = {
  url: string
  width: number
  height: number
}

export type TrackArtist = {
  id: string
  name: string
}

export type TrackAlbum = {
  id: string
  name: string
  images: TrackImage[]
}

export type Track = {
  id: string
  name: string
  artists: TrackArtist[]
  album: TrackAlbum
  preview_url: string | null
  duration_ms: number
}

export function searchTracks(q: string): Promise<Track[]> {
  return apiFetch(`/tracks/search?q=${encodeURIComponent(q)}`)
}

export function digSimilarTracks(id: string): Promise<Track[]> {
  return apiFetch(`/tracks/${id}/dig`)
}

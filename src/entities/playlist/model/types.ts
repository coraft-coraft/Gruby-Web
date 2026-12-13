import type { Track } from '@/shared/api'

export type Playlist = {
  id: string
  name: string
  trackCount: number
  createdAt: string
}

export type PlaylistDetail = Playlist & {
  tracks: Track[]
}

export type ExportPlatform = 'spotify' | 'youtube-music' | 'apple-music'

import * as stylex from '@stylexjs/stylex'
import { useRef, useState } from 'react'
import type { Track } from '@/shared/api'
import { Skeleton } from '../Skeleton'
import { s } from './index.stylex'

type TrackGridProps = {
  tracks: Track[]
  onAddClick: (track: Track) => void
}

export function TrackGrid({ tracks, onAddClick }: TrackGridProps) {
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  function handlePreview(e: React.MouseEvent, track: Track) {
    e.stopPropagation()
    if (!track.previewUrl) return
    if (playingId === track.id) {
      audioRef.current?.pause()
      setPlayingId(null)
      return
    }
    if (audioRef.current) audioRef.current.pause()
    const audio = new Audio(track.previewUrl)
    audio.play()
    audio.addEventListener('ended', () => setPlayingId(null))
    audioRef.current = audio
    setPlayingId(track.id)
  }

  return (
    <div {...stylex.props(s.grid)}>
      {tracks.map(track => (
        <div
          key={track.id}
          {...stylex.props(s.albumItem)}
          onMouseEnter={() => setHoveredId(track.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <div {...stylex.props(s.coverWrap)}>
            {track.albumCover && (
              <img src={track.albumCover} alt={track.name} {...stylex.props(s.albumCoverImg)} />
            )}
            <button
              {...stylex.props(s.addBtn, hoveredId === track.id && s.addBtnVisible)}
              onClick={e => { e.stopPropagation(); onAddClick(track) }}
              aria-label="플레이리스트에 추가"
            >
              <PlusIcon />
            </button>
          </div>
          <div {...stylex.props(s.trackInfo)}>
            <div {...stylex.props(s.trackText)}>
              <p {...stylex.props(s.albumTitle)}>{track.name}</p>
              <p {...stylex.props(s.albumArtist)}>{track.artist}</p>
            </div>
            {track.previewUrl && (
              <button
                {...stylex.props(s.previewBtn)}
                onClick={e => handlePreview(e, track)}
                aria-label={playingId === track.id ? '미리듣기 정지' : '미리듣기'}
              >
                {playingId === track.id ? <PauseIcon /> : <PlayIcon />}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

type TrackGridSkeletonProps = {
  count: number
}

export function TrackGridSkeleton({ count }: TrackGridSkeletonProps) {
  return (
    <div {...stylex.props(s.grid)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} {...stylex.props(s.albumItem)}>
          <div {...stylex.props(s.coverWrap)}>
            <Skeleton style={s.skeletonCover} />
          </div>
          <Skeleton style={s.skeletonTitle} />
          <Skeleton style={s.skeletonArtist} />
        </div>
      ))}
    </div>
  )
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="3" y="2" width="4" height="12" rx="1" fill="currentColor" />
      <rect x="9" y="2" width="4" height="12" rx="1" fill="currentColor" />
    </svg>
  )
}

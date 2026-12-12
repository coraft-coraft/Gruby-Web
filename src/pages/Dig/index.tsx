import * as stylex from '@stylexjs/stylex'
import { useState, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { digSimilarTracks, type Track } from '@/shared/api/tracks'
import { LoginModal } from '@/shared/ui/LoginModal'
import { PlaylistSelectModal } from '@/shared/ui/PlaylistSelectModal'
import { s } from './index.stylex'

const SKELETON_COUNT = 8

function isLoggedIn(): boolean {
  return !!localStorage.getItem('token')
}

type DigGridProps = {
  tracks: Track[]
  onAddClick: (track: Track) => void
}

function DigGrid({ tracks, onAddClick }: DigGridProps) {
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

function SkeletonGrid() {
  return (
    <div {...stylex.props(s.grid)}>
      {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
        <div key={i} {...stylex.props(s.albumItem)}>
          <div {...stylex.props(s.skeletonCover)} />
          <div {...stylex.props(s.skeletonTitle)} />
          <div {...stylex.props(s.skeletonArtist)} />
        </div>
      ))}
    </div>
  )
}

type DigProps = {
  trackId: string
  sourceTrack?: Track
}

type AddedBanner = {
  trackName: string
  trackArtist: string
  trackCover: string
  playlistName: string
}

export function Dig({ trackId, sourceTrack }: DigProps) {
  const navigate = useNavigate()
  const locationState = useRouterState({ select: s => s.location.state }) as AddedBanner | null

  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [playlistModalTrack, setPlaylistModalTrack] = useState<Track | null>(null)

  const { data: similarTracks, isPending, isError } = useQuery({
    queryKey: ['dig', trackId],
    queryFn: () => digSimilarTracks(trackId),
  })

  function handleAddClick(track: Track) {
    if (!isLoggedIn()) {
      setLoginModalOpen(true)
      return
    }
    setPlaylistModalTrack(track)
  }

  function handleAdded(addedTrackId: string, playlistName: string) {
    setPlaylistModalTrack(null)
    navigate({
      to: '/dig/$trackId',
      params: { trackId: addedTrackId },
      state: {
        trackName: playlistModalTrack?.name ?? '',
        trackArtist: playlistModalTrack?.artist ?? '',
        trackCover: playlistModalTrack?.albumCover ?? '',
        playlistName,
      } satisfies AddedBanner,
    })
  }

  return (
    <main {...stylex.props(s.main)}>
      <div {...stylex.props(s.inner)}>
        {sourceTrack && (
          <>
            <div {...stylex.props(s.sourceSection)}>
              {sourceTrack.albumCover && (
                <img
                  src={sourceTrack.albumCover}
                  alt={sourceTrack.name}
                  {...stylex.props(s.sourceCover)}
                />
              )}
              <div {...stylex.props(s.sourceInfo)}>
                <span {...stylex.props(s.sourceLabel)}>기준 트랙</span>
                <p {...stylex.props(s.sourceName)}>{sourceTrack.name}</p>
                <p {...stylex.props(s.sourceArtist)}>{sourceTrack.artist}</p>
              </div>
            </div>
            <div {...stylex.props(s.divider)} />
          </>
        )}

        <div>
          {locationState?.playlistName && (
            <div {...stylex.props(s.addedBanner)}>
              {locationState.trackCover && (
                <img src={locationState.trackCover} alt={locationState.trackName} {...stylex.props(s.addedBannerCover)} />
              )}
              <p {...stylex.props(s.addedBannerText)}>
                <span {...stylex.props(s.addedBannerTrack)}>{locationState.trackName}</span>
                이/가{' '}
                <span {...stylex.props(s.addedBannerPlaylist)}>{locationState.playlistName}</span>
                에 추가되었어요
              </p>
            </div>
          )}
          <p {...stylex.props(s.sectionTitle)}>비슷한 곡 추천</p>
          {isPending && <SkeletonGrid />}
          {isError && <p {...stylex.props(s.errorMessage)}>추천 곡을 불러오지 못했어요</p>}
          {!isPending && !isError && similarTracks?.length === 0 && (
            <p {...stylex.props(s.message)}>비슷한 곡을 찾지 못했어요</p>
          )}
          {!isPending && !isError && similarTracks && similarTracks.length > 0 && (
            <DigGrid tracks={similarTracks} onAddClick={handleAddClick} />
          )}
        </div>
      </div>

      <LoginModal open={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
      <PlaylistSelectModal
        open={playlistModalTrack !== null}
        onClose={() => setPlaylistModalTrack(null)}
        trackId={playlistModalTrack?.id ?? ''}
        onAdded={handleAdded}
      />
    </main>
  )
}

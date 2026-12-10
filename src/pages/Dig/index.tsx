import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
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
  onAddClick: (trackId: string) => void
}

function DigGrid({ tracks, onAddClick }: DigGridProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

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
              onClick={e => { e.stopPropagation(); onAddClick(track.id) }}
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

export function Dig({ trackId, sourceTrack }: DigProps) {
  const navigate = useNavigate()
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [playlistModalTrackId, setPlaylistModalTrackId] = useState<string | null>(null)

  const { data: similarTracks, isPending, isError } = useQuery({
    queryKey: ['dig', trackId],
    queryFn: () => digSimilarTracks(trackId),
  })

  function handleAddClick(id: string) {
    if (!isLoggedIn()) {
      setLoginModalOpen(true)
      return
    }
    setPlaylistModalTrackId(id)
  }

  function handleAdded(addedTrackId: string) {
    setPlaylistModalTrackId(null)
    navigate({ to: '/dig/$trackId', params: { trackId: addedTrackId } })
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
        open={playlistModalTrackId !== null}
        onClose={() => setPlaylistModalTrackId(null)}
        trackId={playlistModalTrackId ?? ''}
        onAdded={handleAdded}
      />
    </main>
  )
}

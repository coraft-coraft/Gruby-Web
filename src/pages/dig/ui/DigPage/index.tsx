import * as stylex from '@stylexjs/stylex'
import { useEffect, useRef, useState } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { digQueries } from '@/entities/dig'
import { LoginModal } from '@/features/auth'
import { PlaylistSelectModal } from '@/features/playlist'
import { hasToken, type Track } from '@/shared/api'
import { TrackGrid, TrackGridSkeleton } from '@/shared/ui'
import { s } from './index.stylex'

const SKELETON_COUNT = 8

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

function SentinelLoader({ onLoad }: { onLoad: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const onLoadRef = useRef(onLoad)
  onLoadRef.current = onLoad

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) onLoadRef.current()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} />
}

export function DigPage({ trackId, sourceTrack }: DigProps) {
  const navigate = useNavigate()
  const locationState = useRouterState({ select: s => s.location.state }) as unknown as AddedBanner | null

  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [playlistModalTrack, setPlaylistModalTrack] = useState<Track | null>(null)

  const { data, isPending, isError, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery(digQueries.similar(trackId))

  const tracks = data ? [...new Map(data.pages.flatMap(p => p.items).map(t => [t.id, t])).values()] : []

  function handleAddClick(track: Track) {
    if (!hasToken()) {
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
      } as never,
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
          {isPending && <TrackGridSkeleton count={SKELETON_COUNT} />}
          {isError && <p {...stylex.props(s.errorMessage)}>추천 곡을 불러오지 못했어요</p>}
          {!isPending && !isError && tracks.length === 0 && (
            <p {...stylex.props(s.message)}>비슷한 곡을 찾지 못했어요</p>
          )}
          {!isPending && !isError && tracks.length > 0 && (
            <>
              <TrackGrid tracks={tracks} onAddClick={handleAddClick} />
              {isFetchingNextPage && <TrackGridSkeleton count={SKELETON_COUNT} />}
              {hasNextPage && <SentinelLoader onLoad={fetchNextPage} />}
            </>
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

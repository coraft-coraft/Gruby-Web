import * as stylex from '@stylexjs/stylex'
import { useEffect, useRef, useState } from 'react'
import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { Route } from '@/routes/index'
import { getGenres, searchTracks, getGenreTracks, type Track } from '@/shared/api/tracks'
import { LoginModal } from '@/shared/ui/LoginModal'
import { PlaylistSelectModal } from '@/shared/ui/PlaylistSelectModal'
import { Skeleton } from '@/shared/ui/Skeleton'
import { s } from './index.stylex'

const SKELETON_COUNT = 12

const TRACK_CACHE_TIME = 60 * 60 * 1000

const trackCacheOptions = {
  staleTime: TRACK_CACHE_TIME,
  gcTime: TRACK_CACHE_TIME,
  refetchOnMount: false,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
} as const

function isLoggedIn(): boolean {
  return !!localStorage.getItem('token')
}

type TrackGridProps = {
  tracks: Track[]
  onAddClick: (track: Track) => void
}

function TrackGrid({ tracks, onAddClick }: TrackGridProps) {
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

type ContentProps = {
  genreId: string
  onAddClick: (track: Track) => void
}

function HomeContent({ genreId, onAddClick }: ContentProps) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['tracks', 'genre', genreId],
    ...trackCacheOptions,
    queryFn: ({ pageParam }) => getGenreTracks(genreId, pageParam as number),
    getNextPageParam: lastPage => {
      const next = lastPage.offset + lastPage.limit
      return next < lastPage.total ? next : undefined
    },
    initialPageParam: 0,
  })

  if (!data) return <SkeletonGrid />

  const tracks = [...new Map(data.pages.flatMap(p => p.items).map(t => [t.id, t])).values()]

  return (
    <>
      <TrackGrid tracks={tracks} onAddClick={onAddClick} />
      {isFetchingNextPage && <SkeletonGrid />}
      {hasNextPage && <SentinelLoader onLoad={fetchNextPage} />}
    </>
  )
}

type SearchContentProps = {
  q: string
  onAddClick: (track: Track) => void
}

function SearchContent({ q, onAddClick }: SearchContentProps) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['tracks', 'search', q],
    ...trackCacheOptions,
    queryFn: ({ pageParam }) => searchTracks(q, pageParam as number),
    getNextPageParam: lastPage => {
      const next = lastPage.offset + lastPage.limit
      return next < lastPage.total ? next : undefined
    },
    initialPageParam: 0,
  })

  if (!data) return <SkeletonGrid />

  const tracks = [...new Map(data.pages.flatMap(p => p.items).map(t => [t.id, t])).values()]
  const total = data.pages[0]?.total ?? 0

  return (
    <>
      <p {...stylex.props(s.resultCount)}>
        <span {...stylex.props(s.resultQuery)}>{q}</span> 검색 결과 {total}개
      </p>
      {tracks.length === 0 ? (
        <p {...stylex.props(s.message)}>검색 결과가 없어요</p>
      ) : (
        <>
          <TrackGrid tracks={tracks} onAddClick={onAddClick} />
          {isFetchingNextPage && <SkeletonGrid />}
          {hasNextPage && (
            <button
              {...stylex.props(s.loadMore)}
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
            >
              {isFetchingNextPage ? '불러오는 중...' : '더보기'}
            </button>
          )}
        </>
      )}
    </>
  )
}

export function Home() {
  const { q } = Route.useSearch()
  const navigate = useNavigate()

  const [selectedGenreId, setSelectedGenreId] = useState<string | null>(null)
  const isSearching = q.length > 0
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [playlistModalTrack, setPlaylistModalTrack] = useState<Track | null>(null)

  const { data: genres = [] } = useQuery({
    queryKey: ['tracks', 'genres'],
    ...trackCacheOptions,
    queryFn: getGenres,
  })

  useEffect(() => {
    if (genres.length > 0 && !selectedGenreId) {
      setSelectedGenreId(genres[0].id)
    }
  }, [genres, selectedGenreId])

  function handleAddClick(track: Track) {
    if (!isLoggedIn()) {
      setLoginModalOpen(true)
      return
    }
    setPlaylistModalTrack(track)
  }

  function handleAdded(trackId: string, playlistName: string) {
    navigate({
      to: '/dig/$trackId',
      params: { trackId },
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
        {!isSearching && (
          <div {...stylex.props(s.genreScroll)}>
            {genres.length === 0
              ? Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} style={s.skeletonChip} />
                ))
              : genres.map(genre => (
                  <button
                    key={genre.id}
                    {...stylex.props(s.chip, selectedGenreId === genre.id && s.chipActive)}
                    onClick={() => setSelectedGenreId(genre.id)}
                  >
                    {genre.name}
                  </button>
                ))}
          </div>
        )}

        {isSearching ? (
          <SearchContent key={q} q={q} onAddClick={handleAddClick} />
        ) : selectedGenreId ? (
          <HomeContent key={selectedGenreId} genreId={selectedGenreId} onAddClick={handleAddClick} />
        ) : (
          <SkeletonGrid />
        )}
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

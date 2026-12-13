import * as stylex from '@stylexjs/stylex'
import { useEffect, useRef, useState } from 'react'
import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { homeQueries } from '@/entities/home'
import { LoginModal } from '@/features/auth'
import { PlaylistSelectModal } from '@/features/playlist'
import { hasToken, type Track } from '@/shared/api'
import { Skeleton, TrackGrid, TrackGridSkeleton } from '@/shared/ui'
import { s } from './index.stylex'

const SKELETON_COUNT = 12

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
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery(homeQueries.genreTracks(genreId))

  if (!data) return <TrackGridSkeleton count={SKELETON_COUNT} />

  const tracks = [...new Map(data.pages.flatMap(p => p.items).map(t => [t.id, t])).values()]

  return (
    <>
      <TrackGrid tracks={tracks} onAddClick={onAddClick} />
      {isFetchingNextPage && <TrackGridSkeleton count={SKELETON_COUNT} />}
      {hasNextPage && <SentinelLoader onLoad={fetchNextPage} />}
    </>
  )
}

type SearchContentProps = {
  q: string
  onAddClick: (track: Track) => void
}

function SearchContent({ q, onAddClick }: SearchContentProps) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery(homeQueries.search(q))

  if (!data) return <TrackGridSkeleton count={SKELETON_COUNT} />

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
          {isFetchingNextPage && <TrackGridSkeleton count={SKELETON_COUNT} />}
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

export function HomePage() {
  const { q } = useSearch({ from: '/' })
  const navigate = useNavigate()

  const [selectedGenreId, setSelectedGenreId] = useState<string | null>(null)
  const isSearching = q.length > 0
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [playlistModalTrack, setPlaylistModalTrack] = useState<Track | null>(null)

  const { data: genres = [] } = useQuery(homeQueries.genres())

  useEffect(() => {
    if (genres.length > 0 && !selectedGenreId) {
      setSelectedGenreId(genres[0].id)
    }
  }, [genres, selectedGenreId])

  function handleAddClick(track: Track) {
    if (!hasToken()) {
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
          <TrackGridSkeleton count={SKELETON_COUNT} />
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

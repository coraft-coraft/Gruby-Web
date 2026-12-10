import * as stylex from '@stylexjs/stylex'
import { useEffect, useRef, useState } from 'react'
import { Route } from '@/routes/index'
import {
  getGenres,
  searchTracks,
  getGenreTracks,
  type Genre,
  type Track,
  type SearchTracksResult,
} from '@/shared/api/tracks'
import { s } from './index.stylex'

export function Home() {
  const { q } = Route.useSearch()
  const isSearching = q.length > 0

  const [genres, setGenres] = useState<Genre[]>([])
  const [selectedGenreId, setSelectedGenreId] = useState<string | null>(null)

  const [tracks, setTracks] = useState<Track[]>([])
  const [total, setTotal] = useState(0)
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sentinelRef = useRef<HTMLDivElement>(null)
  const loadMoreGenreRef = useRef<() => void>(() => {})

  useEffect(() => {
    getGenres().then(data => {
      setGenres(data)
      if (data.length > 0) setSelectedGenreId(data[0].id)
    })
  }, [])

  useEffect(() => {
    if (!q) return
    setLoading(true)
    setError(null)
    searchTracks(q, 0)
      .then((result: SearchTracksResult) => {
        setTracks(result.items ?? [])
        setTotal(result.total ?? 0)
        setOffset((result.offset ?? 0) + (result.limit ?? 12))
      })
      .catch(() => setError('검색 중 오류가 발생했어요'))
      .finally(() => setLoading(false))
  }, [q])

  useEffect(() => {
    if (q || !selectedGenreId) return
    setLoading(true)
    setError(null)
    setTracks([])
    getGenreTracks(selectedGenreId, 0)
      .then((result: SearchTracksResult) => {
        setTracks(result.items ?? [])
        setTotal(result.total ?? 0)
        setOffset((result.offset ?? 0) + (result.limit ?? 12))
      })
      .catch(() => setError('불러오는 중 오류가 발생했어요'))
      .finally(() => setLoading(false))
  }, [selectedGenreId, q])

  loadMoreGenreRef.current = function loadMoreGenre() {
    if (!selectedGenreId || loadingMore || tracks.length >= total) return
    setLoadingMore(true)
    getGenreTracks(selectedGenreId, offset)
      .then((result: SearchTracksResult) => {
        setTracks(prev => [...prev, ...(result.items ?? [])])
        setOffset((result.offset ?? 0) + (result.limit ?? 12))
      })
      .catch(() => setError('불러오는 중 오류가 발생했어요'))
      .finally(() => setLoadingMore(false))
  }

  useEffect(() => {
    if (isSearching) return
    const sentinel = sentinelRef.current
    if (!sentinel) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) loadMoreGenreRef.current()
    })
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [isSearching])

  function loadMoreSearch() {
    if (!q || loadingMore) return
    setLoadingMore(true)
    searchTracks(q, offset)
      .then((result: SearchTracksResult) => {
        setTracks(prev => [...prev, ...(result.items ?? [])])
        setOffset((result.offset ?? 0) + (result.limit ?? 12))
      })
      .catch(() => setError('검색 중 오류가 발생했어요'))
      .finally(() => setLoadingMore(false))
  }

  return (
    <main {...stylex.props(s.main)}>
      <div {...stylex.props(s.inner)}>
        {!isSearching && genres.length > 0 && (
          <div {...stylex.props(s.genreScroll)}>
            {genres.map(genre => (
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

        {loading && <p {...stylex.props(s.message)}>불러오는 중...</p>}
        {error && <p {...stylex.props(s.message)}>{error}</p>}

        {isSearching && !loading && !error && (
          <>
            <p {...stylex.props(s.resultCount)}>
              <span {...stylex.props(s.resultQuery)}>{q}</span> 검색 결과 {total}개
            </p>
            <div {...stylex.props(s.grid)}>
              {tracks.map(track => (
                <button key={track.id} {...stylex.props(s.albumItem)}>
                  {track.albumCover ? (
                    <img
                      src={track.albumCover}
                      alt={track.name}
                      {...stylex.props(s.albumCoverImg)}
                    />
                  ) : (
                    <div {...stylex.props(s.albumCoverFallback)} />
                  )}
                  <p {...stylex.props(s.albumTitle)}>{track.name}</p>
                  <p {...stylex.props(s.albumArtist)}>{track.artist}</p>
                </button>
              ))}
            </div>
            {tracks.length === 0 && (
              <p {...stylex.props(s.message)}>검색 결과가 없어요</p>
            )}
            {tracks.length > 0 && tracks.length < total && (
              <button {...stylex.props(s.loadMore)} onClick={loadMoreSearch} disabled={loadingMore}>
                {loadingMore ? '불러오는 중...' : '더보기'}
              </button>
            )}
          </>
        )}

        {!isSearching && !loading && !error && (
          <>
            <div {...stylex.props(s.grid)}>
              {tracks.map(track => (
                <button key={track.id} {...stylex.props(s.albumItem)}>
                  {track.albumCover ? (
                    <img
                      src={track.albumCover}
                      alt={track.name}
                      {...stylex.props(s.albumCoverImg)}
                    />
                  ) : (
                    <div {...stylex.props(s.albumCoverFallback)} />
                  )}
                  <p {...stylex.props(s.albumTitle)}>{track.name}</p>
                  <p {...stylex.props(s.albumArtist)}>{track.artist}</p>
                </button>
              ))}
            </div>
            {loadingMore && <p {...stylex.props(s.message)}>불러오는 중...</p>}
            <div ref={sentinelRef} />
          </>
        )}
      </div>
    </main>
  )
}

import * as stylex from '@stylexjs/stylex'
import { useEffect, useState } from 'react'
import { Route } from '@/routes/index'
import { searchTracks, type Track } from '@/shared/api/tracks'
import { s } from './index.stylex'

const GENRES = ['전체', '힙합', 'R&B', '재즈', '록', '일렉트로닉', '클래식', '팝', '인디', '소울']

const MOCK_ALBUMS = [
  { id: 1, title: 'To Pimp a Butterfly', artist: 'Kendrick Lamar', color: '#1A2744' },
  { id: 2, title: 'Random Access Memories', artist: 'Daft Punk', color: '#1E3A1E' },
  { id: 3, title: 'Blonde', artist: 'Frank Ocean', color: '#3A2A1A' },
  { id: 4, title: 'Malibu', artist: 'Anderson .Paak', color: '#2A1A3A' },
  { id: 5, title: 'Ctrl', artist: 'SZA', color: '#1A3A2E' },
  { id: 6, title: 'DAMN.', artist: 'Kendrick Lamar', color: '#3A1A1A' },
  { id: 7, title: 'Igor', artist: 'Tyler, the Creator', color: '#3A2A1A' },
  { id: 8, title: 'After Hours', artist: 'The Weeknd', color: '#1A1A3A' },
  { id: 9, title: 'Good Kid, m.A.A.d City', artist: 'Kendrick Lamar', color: '#2A3A1A' },
  { id: 10, title: 'channel ORANGE', artist: 'Frank Ocean', color: '#3A1A2A' },
  { id: 11, title: 'Painting Portraits', artist: 'The Internet', color: '#1A3A3A' },
  { id: 12, title: 'Summertime 06', artist: 'Vince Staples', color: '#2A2A3A' },
]

export function Home() {
  const { q } = Route.useSearch()
  const [selectedGenre, setSelectedGenre] = useState(0)
  const [tracks, setTracks] = useState<Track[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!q) {
      setTracks([])
      setError(null)
      return
    }
    setLoading(true)
    setError(null)
    searchTracks(q)
      .then(setTracks)
      .catch(() => setError('검색 중 오류가 발생했어요'))
      .finally(() => setLoading(false))
  }, [q])

  const isSearching = q.length > 0

  return (
    <main {...stylex.props(s.main)}>
      <div {...stylex.props(s.inner)}>
        {!isSearching && (
          <div {...stylex.props(s.genreScroll)}>
            {GENRES.map((genre, i) => (
              <button
                key={genre}
                {...stylex.props(s.chip, selectedGenre === i && s.chipActive)}
                onClick={() => setSelectedGenre(i)}
              >
                {genre}
              </button>
            ))}
          </div>
        )}

        {loading && <p {...stylex.props(s.message)}>검색 중...</p>}
        {error && <p {...stylex.props(s.message)}>{error}</p>}

        {isSearching && !loading && !error && (
          <>
            <p {...stylex.props(s.resultCount)}>
              <span {...stylex.props(s.resultQuery)}>{q}</span> 검색 결과 {tracks.length}개
            </p>
            <div {...stylex.props(s.grid)}>
              {tracks.map(track => (
                <button key={track.id} {...stylex.props(s.albumItem)}>
                  {track.album.images[0] ? (
                    <img
                      src={track.album.images[0].url}
                      alt={track.album.name}
                      {...stylex.props(s.albumCoverImg)}
                    />
                  ) : (
                    <div {...stylex.props(s.albumCoverFallback)} />
                  )}
                  <p {...stylex.props(s.albumTitle)}>{track.name}</p>
                  <p {...stylex.props(s.albumArtist)}>
                    {track.artists.map(a => a.name).join(', ')}
                  </p>
                </button>
              ))}
            </div>
            {tracks.length === 0 && (
              <p {...stylex.props(s.message)}>검색 결과가 없어요</p>
            )}
          </>
        )}

        {!isSearching && !loading && (
          <div {...stylex.props(s.grid)}>
            {MOCK_ALBUMS.map(album => (
              <button key={album.id} {...stylex.props(s.albumItem)}>
                <div
                  {...stylex.props(s.albumCover)}
                  style={{ '--bg': album.color } as React.CSSProperties}
                />
                <p {...stylex.props(s.albumTitle)}>{album.title}</p>
                <p {...stylex.props(s.albumArtist)}>{album.artist}</p>
              </button>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

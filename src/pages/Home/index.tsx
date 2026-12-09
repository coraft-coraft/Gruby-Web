import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { s } from './index.stylex'

const GENRES = ['전체', '힙합', 'R&B', '재즈', '록', '일렉트로닉', '클래식', '팝', '인디', '소울']

const ALBUMS = [
  { id: 1, title: 'To Pimp a Butterfly', artist: 'Kendrick Lamar', year: 2015, color: '#1A2744' },
  { id: 2, title: 'Random Access Memories', artist: 'Daft Punk', year: 2013, color: '#1E3A1E' },
  { id: 3, title: 'Blonde', artist: 'Frank Ocean', year: 2016, color: '#3A2A1A' },
  { id: 4, title: 'Malibu', artist: 'Anderson .Paak', year: 2016, color: '#2A1A3A' },
  { id: 5, title: 'Ctrl', artist: 'SZA', year: 2017, color: '#1A3A2E' },
  { id: 6, title: 'DAMN.', artist: 'Kendrick Lamar', year: 2017, color: '#3A1A1A' },
  { id: 7, title: 'Igor', artist: 'Tyler, the Creator', year: 2019, color: '#3A2A1A' },
  { id: 8, title: 'After Hours', artist: 'The Weeknd', year: 2020, color: '#1A1A3A' },
  { id: 9, title: 'Good Kid, m.A.A.d City', artist: 'Kendrick Lamar', year: 2012, color: '#2A3A1A' },
  { id: 10, title: 'channel ORANGE', artist: 'Frank Ocean', year: 2012, color: '#3A1A2A' },
  { id: 11, title: 'Painting Portraits', artist: 'The Internet', year: 2015, color: '#1A3A3A' },
  { id: 12, title: 'Summertime 06', artist: 'Vince Staples', year: 2015, color: '#2A2A3A' },
]

export function Home() {
  const [selectedGenre, setSelectedGenre] = useState(0)

  return (
    <main {...stylex.props(s.main)}>
      <div {...stylex.props(s.inner)}>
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
        <div {...stylex.props(s.grid)}>
          {ALBUMS.map(album => (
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
      </div>
    </main>
  )
}

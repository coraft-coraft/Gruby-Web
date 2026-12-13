import { queryOptions } from '@tanstack/react-query'
import { getPlaylist, getPlaylists } from '../api/playlistApi'

export const playlistQueries = {
  list: () =>
    queryOptions({
      queryKey: ['playlists'],
      queryFn: getPlaylists,
    }),

  detail: (playlistId: string) =>
    queryOptions({
      queryKey: ['playlist', playlistId],
      queryFn: () => getPlaylist(playlistId),
    }),
}

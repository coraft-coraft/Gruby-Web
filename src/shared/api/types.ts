/** 여러 도메인(home, dig, playlist)이 함께 쓰는 백엔드 Track DTO예요 */
export type Track = {
  id: string
  name: string
  artist: string
  albumCover: string
  previewUrl?: string
}

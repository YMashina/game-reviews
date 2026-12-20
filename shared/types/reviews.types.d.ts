import type {Game} from "./games.types";

export type ReviewType = {
  id: number
  authorId: number
  rating: number
  text: string
  gameId: number
  createdAt: string
  updatedAt: string
}
export type ReviewInfo = ReviewType & {
  game: Game
  author: {
    id: number
    username: string
  }
}